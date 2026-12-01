import type { MedicineInterface } from "../../types/Medicine";
import { MedicineCardWrapper, MedicineName, MedicineHeader, MedicineDetails, MedicineInfo } from "./MedicineCard.styled";
import { Collapsible } from '@base-ui/react/collapsible';
import { AnimatePresence, motion } from "framer-motion";

interface MedicineCardProps {
    medicine: MedicineInterface;
}


const MedicineCard = ({ medicine }: MedicineCardProps) => {
    return (
        <MedicineCardWrapper>
            <MedicineHeader>
                <MedicineName>{medicine.name}</MedicineName>
                <span>{medicine.form}</span>
                <span>{medicine.dosage}</span>
            </MedicineHeader>

            <MedicineDetails>
                <MedicineInfo>
                    <span>Остаток</span>
                    <strong>
                        {medicine.remainingQuantity} {medicine.unit}
                    </strong>
                </MedicineInfo>

                <MedicineInfo>
                    <span>Срок годности</span>
                    <strong>{medicine.expirationDate}</strong>
                </MedicineInfo>
            </MedicineDetails>
            <Collapsible.Root>
                <Collapsible.Trigger>
                    Подробнее
                </Collapsible.Trigger>

                <Collapsible.Panel keepMounted>
                    <motion.div
                        initial={false}
                        animate={{
                            height: "auto",
                            opacity: 1,
                        }}
                        exit={{
                            height: 0,
                            opacity: 0,
                        }}
                    >
                        <div>Дополнительная информация</div>
                    </motion.div>
                </Collapsible.Panel>
            </Collapsible.Root>
        </MedicineCardWrapper>
    )
}

export default MedicineCard;

