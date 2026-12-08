import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import MailIcon from '@mui/icons-material/Mail';

const meta = {
  title: 'Navigation/Speed Dial',
  component: M.SpeedDial,
  parameters: {
    docs: {
      description: {
        component: '[Speed Dial 사용 가이드](https://mui.com/material-ui/react-speed-dial/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [value, setValue] = useState('');
    return (
      <M.Box sx={{ height: 230, position: 'relative' }}>
        <M.SpeedDial
          ariaLabel="Item actions"
          sx={{ position: 'absolute', bottom: 12, right: 12 }}
          icon={<M.SpeedDialIcon />}
        >
          <M.SpeedDialAction
            icon={<MailIcon />}
            slotProps={{ tooltip: { title: 'Share' } }}
            onClick={() => setValue('Shared')}
          />
          <M.SpeedDialAction
            icon={<AddIcon />}
            slotProps={{ tooltip: { title: 'Add' } }}
            onClick={() => setValue('Added')}
          />
        </M.SpeedDial>
        <M.Typography aria-live="polite">{value}</M.Typography>
      </M.Box>
    );
  },
};
