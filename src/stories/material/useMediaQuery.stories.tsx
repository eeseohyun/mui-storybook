import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = { title: 'Utils/useMediaQuery' } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const matches = M.useMediaQuery('(min-width:600px)');
    return <M.Typography>{matches ? '600 px or wider' : 'Narrower than 600 px'}</M.Typography>;
  },
};
