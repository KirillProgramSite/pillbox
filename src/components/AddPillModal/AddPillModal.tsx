
import { Dialog, Tabs } from "@base-ui/react";
import { Field } from "@base-ui/react/field";
import { Fieldset } from "@base-ui/react/fieldset";

import {
    AddPillButton,
    ModalOverlay,
    ModalContent,
    ModalCloseButton,
    ModalDescription,
    ModalTitle,
    PillFormTabs,
    PillFormTab,
    FormField,
    FormSection,
} from "./AddPillModal.styled";

export const AddPillModal = () => {
    return (
        <Dialog.Root>
            <AddPillButton>
                Добавить лекарство
            </AddPillButton>

            <Dialog.Portal>
                <ModalOverlay />

                <ModalContent>
                    <div>
                        <ModalTitle>
                            Добавление нового лекарства
                        </ModalTitle>

                        <ModalDescription>
                            <Tabs.Root defaultValue="info">
                                <PillFormTabs>
                                    <PillFormTab value="info">
                                        Информация
                                    </PillFormTab>

                                    <PillFormTab value="dosage">
                                        Дозировка
                                    </PillFormTab>

                                    <PillFormTab value="add-info">
                                        Дополнительно
                                    </PillFormTab>

                                    <Tabs.Indicator />
                                </PillFormTabs>

                                <Tabs.Panel value="info">
                                    <FormSection>
                                        <Fieldset.Legend>
                                            Основная информация
                                        </Fieldset.Legend>

                                        <FormField>
                                            <Field.Root>
                                                <Field.Label>
                                                    Название лекарства
                                                </Field.Label>
                                                <Field.Control placeholder="Например, Аспирин" />
                                            </Field.Root>
                                        </FormField>

                                        <FormField>
                                            <Field.Root>
                                                <Field.Label>
                                                    Категория
                                                </Field.Label>
                                                <Field.Control placeholder="Антибиотик" />
                                            </Field.Root>
                                        </FormField>

                                        <FormField>
                                            <Field.Root>
                                                <Field.Label>
                                                    Форма выпуска
                                                </Field.Label>
                                                <Field.Control placeholder="Таблетки" />
                                            </Field.Root>
                                        </FormField>
                                    </FormSection>
                                </Tabs.Panel>

                                <Tabs.Panel value="dosage">
                                    <FormSection>
                                        <Fieldset.Legend>
                                            Количество и дозировка
                                        </Fieldset.Legend>

                                        <FormField>
                                            <Field.Root>
                                                <Field.Label>
                                                    Дозировка
                                                </Field.Label>
                                                <Field.Control placeholder="100 мг" />
                                            </Field.Root>
                                        </FormField>

                                        <FormField>
                                            <Field.Root>
                                                <Field.Label>
                                                    Количество
                                                </Field.Label>
                                                <Field.Control placeholder="10" />
                                            </Field.Root>
                                        </FormField>

                                        <FormField>
                                            <Field.Root>
                                                <Field.Label>
                                                    Единица измерения
                                                </Field.Label>
                                                <Field.Control placeholder="Таблетки" />
                                            </Field.Root>
                                        </FormField>
                                    </FormSection>
                                </Tabs.Panel>

                                <Tabs.Panel value="add-info">
                                    <FormSection>
                                        <Fieldset.Legend>
                                            Дополнительная информация
                                        </Fieldset.Legend>

                                        <FormField>
                                            <Field.Root>
                                                <Field.Label>
                                                    Срок годности
                                                </Field.Label>
                                                <Field.Control placeholder="Например, 12.2027" />
                                            </Field.Root>
                                        </FormField>

                                        <FormField>
                                            <Field.Root>
                                                <Field.Label>
                                                    Производитель
                                                </Field.Label>
                                                <Field.Control placeholder="Название производителя" />
                                            </Field.Root>
                                        </FormField>

                                        <FormField>
                                            <Field.Root>
                                                <Field.Label>
                                                    Примечание
                                                </Field.Label>
                                                <Field.Control placeholder="Дополнительная информация" />
                                            </Field.Root>
                                        </FormField>
                                    </FormSection>
                                </Tabs.Panel>
                            </Tabs.Root>
                        </ModalDescription>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            marginTop: "16px",
                        }}
                    >
                        <ModalCloseButton>
                            Закрыть
                        </ModalCloseButton>
                    </div>
                </ModalContent>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default AddPillModal;
