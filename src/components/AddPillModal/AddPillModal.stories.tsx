import type { Meta, StoryObj } from '@storybook/react';
import { AddPillModal } from './AddPillModal';


const meta: Meta<typeof AddPillModal> = {
  title: 'Components/AddPillModal',
  component: AddPillModal,
  tags: ['autodocs'], // автогенерация документации
};

export default meta;
type Story = StoryObj<typeof meta>;

// Основное состояние
export const AddPillModalStory: Story = {
  args: {
    variant: 'modal',
    children: 'Окно добавления лекарства',
  },
};