import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const meta = {
  title: 'Data Display/Tooltip',
  component: M.Tooltip,
  parameters: {
    docs: {
      description: { component: '[Tooltip 사용 가이드](https://mui.com/material-ui/react-tooltip/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Tooltip title="Add to inventory">
      <M.IconButton aria-label="Add to inventory">
        <AddIcon />
      </M.IconButton>
    </M.Tooltip>
  ),
};
