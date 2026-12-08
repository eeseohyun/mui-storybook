import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, Stack } from '@mui/material';
const meta = {title:'Feedback/Alert',component:Alert,args:{children:'변경 사항이 저장되었습니다.',severity:'success',variant:'standard'},argTypes:{severity:{control:'radio',options:['success','info','warning','error']},variant:{control:'radio',options:['standard','outlined','filled']}},decorators:[(Story)=> <div style={{width:undefined}}><Story/></div>]} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
