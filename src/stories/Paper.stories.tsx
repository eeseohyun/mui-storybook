import type { Meta, StoryObj } from '@storybook/react-vite';
import { Paper, Stack } from '@mui/material';
const meta = {title:'Surfaces/Paper',component:Paper,args:{children:'콘텐츠 영역',elevation:2,variant:'elevation',sx:{p:3}},argTypes:{elevation:{control:{type:'range',min:0,max:24}},variant:{control:'radio',options:['elevation','outlined']}},decorators:[(Story)=> <div style={{width:undefined}}><Story/></div>]} satisfies Meta<typeof Paper>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
