import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const meta = {
  title: 'Inputs/Floating Action Button',
  component: M.Fab,
  parameters: {
    docs: {
      description: {
        component:
          '[Floating Action Button 사용 가이드](https://mui.com/material-ui/react-floating-action-button/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Fab color="primary" aria-label="Add">
      <AddIcon />
    </M.Fab>
  ),
};
