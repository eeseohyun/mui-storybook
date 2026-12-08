import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import MailIcon from '@mui/icons-material/Mail';

const meta = {
  title: 'Navigation/Bottom Navigation',
  component: M.BottomNavigation,
  parameters: {
    docs: {
      description: {
        component:
          '[Bottom Navigation 사용 가이드](https://mui.com/material-ui/react-bottom-navigation/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [value, setValue] = useState(0);
    return (
      <M.BottomNavigation showLabels value={value} onChange={(_, next) => setValue(next)}>
        <M.BottomNavigationAction label="Inbox" icon={<MailIcon />} />
        <M.BottomNavigationAction label="New" icon={<AddIcon />} />
      </M.BottomNavigation>
    );
  },
};
