import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircularProgress, LinearProgress, Stack } from '@mui/material';
const meta = {title:'Feedback/Progress',component:LinearProgress,args:{variant:'determinate',value:65,color:'primary'},argTypes:{variant:{control:'select',options:['determinate','indeterminate','query']},value:{control:{type:'range',min:0,max:100}}},decorators:[(Story)=> <div style={{width:360}}><Story/></div>]} satisfies Meta<typeof LinearProgress>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Circular: Story = {
  render: () => (
    <Stack direction="row" spacing={3}>
      <CircularProgress aria-label="Loading" />
      <CircularProgress aria-label="Upload progress" variant="determinate" value={65} />
    </Stack>
  ),
};
