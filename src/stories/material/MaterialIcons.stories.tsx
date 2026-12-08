import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import MailIcon from '@mui/icons-material/Mail';

const meta = {
  title: 'Data Display/Material Icons',
  parameters: {
    docs: {
      description: {
        component: '[Material Icons 사용 가이드](https://mui.com/material-ui/react-material-icons/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Stack direction="row" spacing={2}>
      <AddIcon titleAccess="Add" />
      <MailIcon titleAccess="Mail" />
    </M.Stack>
  ),
};
