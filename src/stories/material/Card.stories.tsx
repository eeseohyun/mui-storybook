import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Surfaces/Card',
  component: M.Card,
  parameters: {
    docs: { description: { component: '[Card 사용 가이드](https://mui.com/material-ui/react-card/)' } },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Card variant="outlined" sx={{ maxWidth: 320 }}>
      <M.CardContent>
        <M.Typography variant="h6">Stock level</M.Typography>
        <M.Typography color="text.secondary">12 items available</M.Typography>
      </M.CardContent>
    </M.Card>
  ),
};
