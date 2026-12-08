import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = {
  title: 'Navigation/Tabs',
  component: M.Tabs,
  parameters: {
    docs: { description: { component: '[Tabs 사용 가이드](https://mui.com/material-ui/react-tabs/)' } },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [value, setValue] = useState(0);
    return (
      <>
        <M.Tabs value={value} onChange={(_, next) => setValue(next)} aria-label="Inventory views">
          {['Overview', 'Activity'].map((label, id) => (
            <M.Tab key={label} id={'tab-' + id} aria-controls="tab-panel" label={label} />
          ))}
        </M.Tabs>
        <M.Box id="tab-panel" role="tabpanel" aria-labelledby={'tab-' + value} sx={{ p: 2 }}>
          {value === 0 ? 'Stock summary' : 'Recent updates'}
        </M.Box>
      </>
    );
  },
};
