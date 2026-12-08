import type { Meta, StoryObj } from '@storybook/react-vite';
import { TransferList } from './TransferList';

const meta = {
  title: 'Inputs/Transfer List',
  parameters: {
    docs: {
      description: {
        component: '[Transfer List 사용 가이드](https://mui.com/material-ui/react-transfer-list/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => <TransferList />,
};
