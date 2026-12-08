import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Navigation/Breadcrumbs',
  component: M.Breadcrumbs,
  parameters: {
    docs: {
      description: {
        component: '[Breadcrumbs 사용 가이드](https://mui.com/material-ui/react-breadcrumbs/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Breadcrumbs aria-label="Breadcrumb">
      <M.Link href="./?path=/story/overview-start-here--welcome" target="_top">
        Home
      </M.Link>
      <M.Typography>Inventory</M.Typography>
    </M.Breadcrumbs>
  ),
};
