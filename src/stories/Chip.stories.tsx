import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip, Stack } from '@mui/material';
const meta = {title:'Data Display/Chip',component:Chip,args:{label:'검토 완료',color:'success',variant:'filled',size:'medium',disabled:false},argTypes:{variant:{control:'radio',options:['filled','outlined']},color:{control:'select',options:['default','primary','secondary','success','error','warning','info']},size:{control:'radio',options:['small','medium']}},decorators:[(Story)=> <div style={{width:undefined}}><Story/></div>]} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
