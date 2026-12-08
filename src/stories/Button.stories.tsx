import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button, Stack } from '@mui/material';
const meta = {
  title: 'Inputs/Button',
  component: Button,
  args: {
    children: '저장하기',
    variant: 'contained',
    color: 'primary',
    size: 'medium',
    disabled: false,
  },
  argTypes: {
    variant: { control: 'select', options: ['text', 'outlined', 'contained'] },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'error', 'warning', 'info', 'inherit'],
    },
    size: { control: 'radio', options: ['small', 'medium', 'large'] },
  },
  decorators: [
    (Story) => (
      <div style={{ width: undefined }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { args: { onClick: fn() } };
export const Variants: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Button variant="text">Text</Button>
      <Button variant="outlined">Outlined</Button>
      <Button variant="contained">Contained</Button>
    </Stack>
  ),
};
