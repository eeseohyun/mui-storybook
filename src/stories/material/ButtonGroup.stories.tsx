import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Inputs/Button Group',
  component: M.ButtonGroup,
  parameters: {
    docs: {
      description: {
        component: '[Button Group 사용 가이드](https://mui.com/material-ui/react-button-group/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.ButtonGroup aria-label="Formatting">
      <M.Button>Left</M.Button>
      <M.Button>Center</M.Button>
      <M.Button>Right</M.Button>
    </M.ButtonGroup>
  ),
};
