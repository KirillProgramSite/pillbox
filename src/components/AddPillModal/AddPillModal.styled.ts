import styled, { keyframes } from 'styled-components';
import { Dialog } from '@base-ui/react/dialog';


export const StyledDialogTrigger = styled(Dialog.Trigger)`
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
  from { opacity: 0; transform: translate(-50%, -48%) scale(0.96); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
`;

export const StyledBackdrop = styled(Dialog.Backdrop)`
  background-color: rgba(0, 0, 0, 0.45);
  position: fixed;
  inset: 0; /* Заменяет top/left/right/bottom: 0 */
  z-index: 1000;

  /* Анимация при открытии */
  &[data-state='open'] {
    animation: ${overlayShow} 150ms cubic-bezier(0.16, 1, 0.3, 1);
  }
`;

export const StyledPopup = styled(Dialog.Popup)`
  background-color: white;
  border-radius: 12px;
  box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90vw;
  max-width: 450px;
  max-height: 85vh;
  padding: 24px;
  z-index: 1001;


  &[data-state='open'] {
    animation: ${contentShow} 150ms cubic-bezier(0.16, 1, 0.3, 1);
  }


  &:focus {
    outline: none;
  }
`;


export const StyledTitle = styled(Dialog.Title)`
  margin: 0;
  font-weight: 600;
  font-size: 1.25rem;
  color: #1a1a1a;
  margin-bottom: 8px;
`;


export const StyledDescription = styled(Dialog.Description)`
  margin: 0 0 20px 0;
  color: #666;
  font-size: 1rem;
  line-height: 1.5;
`;


export const StyledCloseButton = styled(Dialog.Close)`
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
