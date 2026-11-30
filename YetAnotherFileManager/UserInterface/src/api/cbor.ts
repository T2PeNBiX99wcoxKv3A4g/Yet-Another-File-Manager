/**
 * A small CBOR reader for the data plane's compact bodies. The host writes definite-length
 * arrays, maps, numbers, strings and booleans, so the reader covers exactly those and rejects
 * anything else instead of guessing.
 */
export function decodeCbor(buffer: ArrayBuffer): unknown {
    const view = new DataView(buffer);
    const text = new TextDecoder();
    let at = 0;

    const lengthOf = (info: number): number => {
        if (info < 24) return info;

        switch (info) {
            case 24:
                return view.getUint8(at++);
            case 25: {
                const value = view.getUint16(at);
                at += 2;
                return value;
            }
            case 26: {
                const value = view.getUint32(at);
                at += 4;
                return value;
            }
            case 27: {
                const high = view.getUint32(at);
                const low = view.getUint32(at + 4);
                at += 8;
                return high * 0x1_0000_0000 + low;
            }
            default:
                throw new Error(`Unsupported CBOR length (${info}).`);
        }
    };

    const half = (value: number): number => {
        const sign = value & 0x8000 ? -1 : 1;
        const exponent = (value >> 10) & 0x1f;
        const mantissa = value & 0x3ff;

        if (exponent === 0) return sign * 2 ** -14 * (mantissa / 1024);
        if (exponent === 31) return mantissa === 0 ? sign * Infinity : Number.NaN;
        return sign * 2 ** (exponent - 15) * (1 + mantissa / 1024);
    };

    const take = (): unknown => {
        if (at >= view.byteLength)
            throw new Error("Truncated CBOR body.");

        const start = view.getUint8(at++);
        const major = start >> 5;
        const info = start & 0x1f;

        switch (major) {
            case 0:
                return lengthOf(info);
            case 1:
                return -1 - lengthOf(info);
            case 2: {
                const length = lengthOf(info);
                const bytes = new Uint8Array(buffer, at, length);
                at += length;
                return bytes;
            }
            case 3: {
                const length = lengthOf(info);
                const value = text.decode(new Uint8Array(buffer, at, length));
                at += length;
                return value;
            }
            case 4: {
                const length = lengthOf(info);
                const items = new Array<unknown>(length);
                for (let index = 0; index < length; index++) items[index] = take();
                return items;
            }
            case 5: {
                const length = lengthOf(info);
                const map: Record<string, unknown> = {};
                for (let index = 0; index < length; index++) {
                    const key = take();
                    map[String(key)] = take();
                }
                return map;
            }
            case 6:
                // A tag only adds meaning the caller does not need; read its value.
                lengthOf(info);
                return take();
            case 7:
                switch (info) {
                    case 20:
                        return false;
                    case 21:
                        return true;
                    case 22:
                        return null;
                    case 23:
                        return undefined;
                    case 25: {
                        const value = view.getUint16(at);
                        at += 2;
                        return half(value);
                    }
                    case 26: {
                        const value = view.getFloat32(at);
                        at += 4;
                        return value;
                    }
                    case 27: {
                        const value = view.getFloat64(at);
                        at += 8;
                        return value;
                    }
                }
        }

        throw new Error(`Unsupported CBOR value (${major}/${info}).`);
    };

    return take();
}

/** Decodes a data route's body, keeping a JSON fallback for a host that still answers that way. */
export async function readCborBody(response: Response): Promise<unknown> {
    const type = response.headers.get("content-type") ?? "";

    if (!type.includes("cbor"))
        return await response.json();

    return decodeCbor(await response.arrayBuffer());
}
