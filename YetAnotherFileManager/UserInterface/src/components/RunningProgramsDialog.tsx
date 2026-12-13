import {useRef} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {useIcon} from "../api/icons";
import {DangerButton, TextButton} from "../ui/buttons";
import {DialogActions, DialogCard, DialogOverlay, DialogTitle} from "../ui/dialog";
import {useDialogKeys} from "../ui/dialogKeys";

/** One running program the backend reported, as the delete saw it. */
export interface RunningProgram {
    name: string;
    id: number;
    path: string;
}

/**
 * Lists the programs that keep a path open, each with its shell icon and process id, so the delete
 * can say what is in the way instead of guessing. A program's own image can still reach the recycle
 * bin, so that case has a confirm button; a folder cannot move, so it only informs.
 */
export function RunningProgramsDialog({programs, message, confirmLabel, onCancel, onConfirm}: {
    programs: RunningProgram[];
    message: string;
    confirmLabel?: string;
    onCancel: () => void;
    onConfirm?: () => void;
}) {
    const t = useTranslation();
    const cancel = useRef<HTMLButtonElement | null>(null);

    // Cancel has the focus: closing the list is the answer that always works.
    useDialogKeys({onCancel, initialFocus: cancel});

    return createPortal(
        <DialogOverlay
            $zIndex={3600}
            onPointerDown={(event) => {
                if (event.target === event.currentTarget) onCancel();
            }}
        >
            <Card role="alertdialog" aria-modal="true">
                <DialogTitle>{t("the_program_is_running")}</DialogTitle>
                <Lead>{message}</Lead>
                <List>
                    {programs.map((program) => (
                        <Program key={program.id} program={program} title={t("process_id_n", {id: program.id})}/>
                    ))}
                </List>
                <DialogActions>
                    <TextButton onClick={onCancel} ref={cancel} type="button">
                        {onConfirm ? t("cancel") : t("ok")}
                    </TextButton>
                    {onConfirm && (
                        <DangerButton onClick={onConfirm} type="button">
                            {confirmLabel ?? t("delete")}
                        </DangerButton>
                    )}
                </DialogActions>
            </Card>
        </DialogOverlay>,
        document.body,
    );
}

function Program({program, title}: { program: RunningProgram; title: string }) {
    const icon = useIcon(program.path, false, true);

    return (
        <Row title={program.path}>
            <IconBox>
                {icon ? <Icon alt="" src={icon}/> : <Dot/>}
            </IconBox>
            <Text>
                <Name>{program.name}</Name>
                <Meta>{title}</Meta>
            </Text>
        </Row>
    );
}

const Card = styled(DialogCard)`
    width: min(520px, 100%);
`;

const Lead = styled.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`;

const List = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 220px;
    margin-bottom: 14px;
    overflow-y: auto;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.55);
`;

const Row = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`;

const IconBox = styled.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`;

const Icon = styled.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`;

const Dot = styled.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`;

const Text = styled.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`;

const Name = styled.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Meta = styled.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;
