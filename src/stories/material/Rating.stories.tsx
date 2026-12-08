import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Inputs/Rating',
  component: M.Rating,
  parameters: {
    docs: {
      description: { component: '[Rating 사용 가이드](https://mui.com/material-ui/react-rating/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => <M.Rating name="quality" defaultValue={3.5} precision={0.5} />,
};
