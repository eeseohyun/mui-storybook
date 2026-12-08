import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Feedback/Skeleton',
  component: M.Skeleton,
  parameters: {
    docs: {
      description: { component: '[Skeleton 사용 가이드](https://mui.com/material-ui/react-skeleton/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Stack width={200}>
      <M.Skeleton variant="rounded" height={80} />
      <M.Skeleton width="70%" />
      <M.Skeleton />
    </M.Stack>
  ),
};
