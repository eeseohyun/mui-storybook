import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Data Display/Icons',
  component: M.SvgIcon,
  parameters: {
    docs: {
      description: {
        component: '[Icons 사용 가이드](https://mui.com/material-ui/react-material-icons/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.SvgIcon color="primary" titleAccess="Check">
      <path d="m9 16.17-4.17-4.17L3.41 13.41 9 19 21 7l-1.41-1.41z" />
    </M.SvgIcon>
  ),
};
