import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider, Stack } from '@mui/material';
const meta = {title:'Inputs/Slider',component:Slider,args:{defaultValue:30,min:0,max:100,step:10,marks:true,valueLabelDisplay:'auto',disabled:false},argTypes:{},decorators:[(Story)=> <div style={{width:360}}><Story/></div>]} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Range: Story = {args:{defaultValue:[20,80]}};
