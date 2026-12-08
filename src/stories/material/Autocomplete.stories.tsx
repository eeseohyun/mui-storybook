import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Inputs/Autocomplete',
  component: M.Autocomplete,
  parameters: {
    docs: {
      description: {
        component: '[Autocomplete 사용 가이드](https://mui.com/material-ui/react-autocomplete/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Autocomplete
      options={['Seoul', 'Busan', 'Jeju']}
      sx={{ width: 260 }}
      renderInput={(params) => <M.TextField {...params} label="City" />}
    />
  ),
};
