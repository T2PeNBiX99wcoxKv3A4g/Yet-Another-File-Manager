import {DataClient, decodeDataBlock, type DataBlock} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** The host's data plane: binary list blocks and raw files. */
export const data = new DataClient({baseMessage: "app.data"});

export {decodeDataBlock as decodeBlock};
export type {DataBlock};
