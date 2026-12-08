import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Surfaces/App Bar',
  component: M.AppBar,
  parameters: {
    docs: {
      description: { component: '[App Bar 사용 가이드](https://mui.com/material-ui/react-app-bar/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.AppBar position="static">
      <M.Toolbar>
        <M.Typography variant="h6">Inventory</M.Typography>
      </M.Toolbar>
    </M.AppBar>
  ),
};
