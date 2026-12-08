import type { Meta, StoryObj } from '@storybook/react-vite';
import Masonry from '@mui/lab/Masonry';
import { Paper } from '@mui/material';

const meta = { title: 'Lab/Masonry', component: Masonry } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <Masonry columns={{ xs: 2, sm: 3 }} spacing={2}>
      {[72, 112, 92, 128, 80, 96].map((height) => (
        <Paper key={height} variant="outlined" sx={{ height, p: 2 }}>
          {height} px
        </Paper>
      ))}
    </Masonry>
  ),
};
