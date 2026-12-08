import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Inputs/Radio Group',
  component: M.RadioGroup,
  parameters: {
    docs: {
      description: {
        component: '[Radio Group 사용 가이드](https://mui.com/material-ui/react-radio-button/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.FormControl>
      <M.FormLabel id="delivery-label">Delivery</M.FormLabel>
      <M.RadioGroup aria-labelledby="delivery-label" defaultValue="standard">
        <M.FormControlLabel value="standard" control={<M.Radio />} label="Standard" />
        <M.FormControlLabel value="express" control={<M.Radio />} label="Express" />
      </M.RadioGroup>
    </M.FormControl>
  ),
};
