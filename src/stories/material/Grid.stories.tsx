import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Layout/Grid',
  component: M.Grid,
  parameters: {
    docs: { description: { component: '[Grid 사용 가이드](https://mui.com/material-ui/react-grid/)' } },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Grid container spacing={2}>
      {[1, 2, 3].map((item) => (
        <M.Grid key={item} size={{ xs: 12, sm: 4 }}>
          <M.Paper variant="outlined" sx={{ p: 2 }}>
            Item {item}
          </M.Paper>
        </M.Grid>
      ))}
    </M.Grid>
  ),
};
