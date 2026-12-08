import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Data Display/List',
  component: M.List,
  parameters: {
    docs: { description: { component: '[List 사용 가이드](https://mui.com/material-ui/react-list/)' } },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.List sx={{ width: 220 }}>
      {['Overview', 'Activity'].map((item) => (
        <M.ListItemButton key={item}>
          <M.ListItemText primary={item} />
        </M.ListItemButton>
      ))}
    </M.List>
  ),
};
