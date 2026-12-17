import {useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {requestFolder} from "../folder-picker";
import {PrimaryButton, TextButton} from "../ui/buttons";
import {DialogActions, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {Field} from "../ui/inputs";
import {useDialogKeys} from "../ui/dialogKeys";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** What the dialog asks for: where the members go, and what the run does besides writing them. */
export interface ExtractChoices {
    /** The folder the members are written into, the same one for every archive of the run. */
    destination: string;
    /** Remove the archive when the extraction is done. */
    deleteAfter: boolean;
    /** Give the archive up as it unpacks, so its space is free while the members land. */
    inPlace: boolean;
    /** Also unpack the archives that came out, one level deep. */
    nested: boolean;
}

interface ExtractDialogProps {
    /** The folder the extraction would use, so the box opens on the answer the entry already had. */
    destination: string;
    /** How many archives the run takes; their destination is this one for all of them. */
    count: number;
    /** Whether the backend says every archive in the run can be extracted. */
    extractable?: boolean;
    /** Whether the run was already asked to free the archive's space. */
    inPlace: boolean;
    /** Whether every archive in the run can give its space up while extracting. */
    inPlaceAvailable?: boolean;
    /** Whether the run was already asked to unpack the inner archives; the setting answers otherwise. */
    nested: boolean;
    onCancel: () => void;
    onExtract: (choices: ExtractChoices) => void;
}

/**
 * The options of one extraction: where its members go, and the two things it can do to the archive
 * on the way. It opens where a bare folder picker used to, so a destination and the flags are asked
 * for in one step. The nested box starts on what the entry asked for, which is the settings row for a
 * plain one, and the free-space box on whether this run already gives the archive up.
 */
export function ExtractDialog({
                                  destination: initialDestination,
                                  count,
                                  extractable = true,
                                  inPlace: initialInPlace,
                                  inPlaceAvailable = false,
                                  nested: initialNested,
                                  onCancel,
                                  onExtract,
                              }: ExtractDialogProps) {
    const t = useTranslation();
    const destinationInput = useRef<HTMLInputElement | null>(null);
    const [destination, setDestination] = useState(initialDestination);
    // Freeing the space is the delete with the drain: one checkbox, because a drain that kept the
    // archive would have freed nothing.
    const canFreeSpace = extractable && inPlaceAvailable;
    const [freeSpace, setFreeSpace] = useState(canFreeSpace && initialInPlace);
    const [unpackInner, setUnpackInner] = useState(extractable && initialNested);

    // The destination has the focus, selected whole, so the dialog opens ready to be typed over.
    useDialogKeys({onCancel, initialFocus: destinationInput, stopOtherKeys: false});

    useEffect(() => {
        destinationInput.current?.select();
    }, []);

    const chosen = destination.trim();

    const submit = () => {
        if (!extractable || chosen.length === 0)
            return;

        onExtract({
            destination: chosen,
            deleteAfter: canFreeSpace && freeSpace,
            inPlace: canFreeSpace && freeSpace,
            nested: extractable && unpackInner,
        });
    };

    return createPortal(
        <DialogOverlay
            $zIndex={3600}
            onPointerDown={(event) => {
                if (event.target === event.currentTarget) onCancel();
            }}
        >
            <Card role="dialog" aria-modal="true">
                <DialogTitle>{t("extract_archive")}</DialogTitle>
                {count > 1 && <Hint>{t("the_destination_is_used_for_every_selected_archive")}</Hint>}
                <Row>
                    <Label>{t("destination")}</Label>
                    <DestinationRow>
                        <PathInput
                            onChange={(event) => setDestination(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    event.preventDefault();
                                    submit();
                                }
                            }}
                            ref={destinationInput}
                            spellCheck={false}
                            value={destination}
                        />
                        <Button
                            onClick={() => void requestFolder(chosen).then((value) => {
                                if (value) setDestination(value);
                            })}
                            type="button"
                        >
                            {t("choose_folder")}
                        </Button>
                    </DestinationRow>
                </Row>

                {canFreeSpace && (
                    <Choice>
                        <input
                            checked={freeSpace}
                            onChange={(event) => setFreeSpace(event.target.checked)}
                            type="checkbox"
                        />
                        <ChoiceText>
                            <span>{t("free_the_archive_s_space_while_extracting")}</span>
                            <Note>
                                {t("the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted")}
                            </Note>
                        </ChoiceText>
                    </Choice>
                )}
                {extractable && (
                    <Choice>
                        <input
                            checked={unpackInner}
                            onChange={(event) => setUnpackInner(event.target.checked)}
                            type="checkbox"
                        />
                        <ChoiceText>
                            <span>{t("also_unpack_the_archives_inside")}</span>
                            <Note>
                                {t("unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only")}
                            </Note>
                        </ChoiceText>
                    </Choice>
                )}
                <Actions>
                    <Button onClick={onCancel} type="button">{t("cancel")}</Button>
                    <Primary disabled={!extractable || chosen.length === 0} onClick={submit} type="button">
                        {t("extract")}
                    </Primary>
                </Actions>
            </Card>
        </DialogOverlay>,
        document.body,
    );
}

const Card = styled(DialogCard)`
    width: min(520px, 100%);
    padding: 18px;
`;

const Row = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`;

const Label = styled.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`;

const DestinationRow = styled.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`;

const PathInput = styled(Field)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`;

const Choice = styled.label`
    display: flex;
    align-items: flex-start;
    gap: 7px;
    margin-bottom: 12px;
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;

    input {
        margin-top: 1px;
        accent-color: var(--accent-primary);
    }
`;

const ChoiceText = styled.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`;

const Note = styled.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`;

/** The line above the fields: how many archives the destination is about to be used for. */
const Hint = styled.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`;

const Actions = styled(DialogActions)`
    margin-top: 18px;
`;

/** The small control beside the destination, and the two buttons that close the dialog. */
const Button = styled(TextButton)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;

const Primary = styled(PrimaryButton)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;
