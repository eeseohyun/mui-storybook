import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Navigation/Link',
  component: M.Link,
  parameters: {
    docs: { description: { component: '[Link 사용 가이드](https://mui.com/material-ui/react-link/)' } },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Link href="https://mui.com/material-ui/react-link/" target="_blank" rel="noreferrer">
      Link documentation
    </M.Link>
  ),
};
