import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, Stack } from '@mui/material';
const meta = {title:'Inputs/Checkbox',component:Checkbox,args:{defaultChecked:true,disabled:false,color:'primary',size:'medium'},argTypes:{color:{control:'select',options:['primary','secondary','success','error','warning']},size:{control:'radio',options:['small','medium']}},decorators:[(Story)=> <div style={{width:undefined}}><Story/></div>]} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
