
import styled, { keyframes } from "styled-components";
import { Dialog } from "@base-ui/react/dialog";
import { Fieldset } from "@base-ui/react/fieldset";
import { Tabs } from "@base-ui/react";

export const AddPillButton = styled(Dialog.Trigger)`
    font-family: var(--font-family);
    color: var(--color-primary-light);
    background: var(--color-primary);
    padding: 10px 14px;
    border-radius: 8px;
    transition: background 0.2s ease;

    &:hover {
        background: var(--color-primary-hover);
    }
`;

const overlayShow = keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
`;

const contentShow = keyframes`
    from {
        opacity: 0;
        transform: translate(-50%, -48%) scale(0.96);
    }
    to {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }
`;

export const ModalOverlay = styled(Dialog.Backdrop)`
    background-color: rgba(0, 0, 0, 0.45);
    position: fixed;
    inset: 0;
    z-index: 1000;

    &[data-state="open"] {
        animation: ${overlayShow} 150ms
            cubic-bezier(0.16, 1, 0.3, 1);
    }
`;

export const ModalContent = styled(Dialog.Popup)`
    background-color: white;
    border-radius: 12px;
    box-shadow:
        hsl(206 22% 7% / 35%) 0px 10px 38px -10px,
        hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100vw;
    max-width: 700px;
    max-height: 85vh;
    padding: 24px;
    z-index: 1001;

    &[data-state="open"] {
        animation: ${contentShow} 150ms
            cubic-bezier(0.16, 1, 0.3, 1);
    }

    &:focus {
        outline: none;
    }
`;

export const ModalTitle = styled(Dialog.Title)`
    margin: 0;
    font-weight: 600;
    font-size: 1.25rem;
    color: #1a1a1a;
    margin-bottom: 8px;
`;

export const ModalDescription = styled(Dialog.Description)`
    margin: 0 0 20px 0;
    color: #666;
    font-size: 1rem;
    line-height: 1.5;
`;

export const ModalCloseButton = styled(Dialog.Close)`
    all: unset;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 16px;
    background-color: #f0f0f0;
    border-radius: 6px;
    font-weight: 500;
    color: #333;
    transition: background-color 0.2s;

    &:hover {
        background-color: #e0e0e0;
    }
`;

export const PillFormTabs = styled(Tabs.List)`
    margin-bottom: 16px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--color-primary-light);
`;

export const PillFormTab = styled(Tabs.Tab)`
    padding: 5px;
    margin-right: 5px;
    font-size: 1rem;
    background-color: transparent;
    color: var(--color-primary);
    border-radius: 8px;
    margin-top: 16px;

    transition:
        background-color 0.5s,
        color 0.2s ease,
        transform 0.2s ease;

    &[data-active] {
        background-color: var(--color-primary-hover);
        color: var(--color-primary-light);
        transform: translateY(-5px);
    }
`;

export const FormSection = styled(Fieldset.Root)`
    margin-bottom: 16px;
    border: none;
`;

export const FormField = styled.div`
    margin-bottom: 10px;
`;
