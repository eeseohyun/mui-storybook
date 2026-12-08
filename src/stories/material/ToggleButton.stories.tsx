import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import { useState } from 'react';

const meta = {
  title: 'Inputs/Toggle Button',
  component: M.ToggleButton,
  parameters: {
    docs: {
      description: {
        component: '[Toggle Button 사용 가이드](https://mui.com/material-ui/react-toggle-button/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [value, setValue] = useState('list');
    return (
      <M.ToggleButtonGroup
        exclusive
        value={value}
        onChange={(_, next) => next && setValue(next)}
        aria-label="View"
      >
        <M.ToggleButton value="list">List</M.ToggleButton>
        <M.ToggleButton value="grid">Grid</M.ToggleButton>
      </M.ToggleButtonGroup>
    );
  },
};
