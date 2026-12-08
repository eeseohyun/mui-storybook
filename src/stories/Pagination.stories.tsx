import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination, Stack } from '@mui/material';
const meta = {title:'Navigation/Pagination',component:Pagination,args:{count:10,defaultPage:1,color:'primary',size:'medium',shape:'rounded',variant:'outlined'},argTypes:{size:{control:'radio',options:['small','medium','large']},shape:{control:'radio',options:['circular','rounded']}},decorators:[(Story)=> <div style={{width:undefined}}><Story/></div>]} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
