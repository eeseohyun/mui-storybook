import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = {
  title: 'Navigation/Stepper',
  component: M.Stepper,
  parameters: {
    docs: {
      description: { component: '[Stepper 사용 가이드](https://mui.com/material-ui/react-stepper/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [step, setStep] = useState(0);
    return (
      <M.Stack spacing={2}>
        <M.Stepper activeStep={step}>
          {['Details', 'Review', 'Done'].map((label) => (
            <M.Step key={label}>
              <M.StepLabel>{label}</M.StepLabel>
            </M.Step>
          ))}
        </M.Stepper>
        <M.Button onClick={() => setStep((step + 1) % 3)}>Next step</M.Button>
      </M.Stack>
    );
  },
};
