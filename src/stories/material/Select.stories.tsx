import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Inputs/Select',
  component: M.Select,
  parameters: {
    docs: {
      description: { component: '[Select 사용 가이드](https://mui.com/material-ui/react-select/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.TextField select label="Status" defaultValue="active" sx={{ width: 200 }}>
      <M.MenuItem value="active">Active</M.MenuItem>
      <M.MenuItem value="archived">Archived</M.MenuItem>
    </M.TextField>
  ),
};
