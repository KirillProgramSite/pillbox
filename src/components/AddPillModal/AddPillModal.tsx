import { Dialog } from "@base-ui/react"
import { StyledBackdrop, StyledCloseButton, StyledDescription, StyledDialogTrigger, StyledPopup, StyledTitle } from "./AddPillModal.styled"




export const AddPillModal = () => {
    return (
        <Dialog.Root>
            <StyledDialogTrigger>Добавить лекарство</StyledDialogTrigger>
            <Dialog.Portal>
                <StyledBackdrop />
                <StyledPopup>
                    <div>
                        <StyledTitle>Добавление нового лекарства</StyledTitle>
                        <StyledDescription>
                           
                        </StyledDescription>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                        <StyledCloseButton>Close</StyledCloseButton>
                    </div>
                </StyledPopup>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

export default AddPillModal