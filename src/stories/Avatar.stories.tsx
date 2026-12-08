import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, Stack } from '@mui/material';
const meta = {title:'Data Display/Avatar',component:Avatar,args:{children:'MK'},argTypes:{},decorators:[(Story)=> <div style={{width:undefined}}><Story/></div>]} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
