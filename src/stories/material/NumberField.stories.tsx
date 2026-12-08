import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { NumberField } from '@base-ui/react/number-field';

const meta = {
  title: 'Inputs/Number Field',
  parameters: {
    docs: {
      description: {
        component: '[Number Field 사용 가이드](https://mui.com/material-ui/react-number-field/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <NumberField.Root defaultValue={2} min={0} max={10}>
      <label>
        <M.Typography component="span">Quantity </M.Typography>
        <NumberField.Input />
      </label>
      <NumberField.Decrement aria-label="Decrease">−</NumberField.Decrement>
      <NumberField.Increment aria-label="Increase">+</NumberField.Increment>
    </NumberField.Root>
  ),
};
