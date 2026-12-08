import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch, Stack } from '@mui/material';
const meta = {title:'Inputs/Switch',component:Switch,args:{defaultChecked:true,disabled:false,color:'primary',size:'medium'},argTypes:{size:{control:'radio',options:['small','medium']}},decorators:[(Story)=> <div style={{width:undefined}}><Story/></div>]} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
