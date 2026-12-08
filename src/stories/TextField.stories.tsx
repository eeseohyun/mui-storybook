import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField, Stack } from '@mui/material';
const meta = {title:'Inputs/Text Field',component:TextField,args:{label:'이름',placeholder:'이름을 입력하세요',variant:'outlined',size:'small',disabled:false,error:false,required:false,helperText:'',defaultValue:''},argTypes:{variant:{control:'select',options:['outlined','filled','standard']},size:{control:'radio',options:['small','medium']}},decorators:[(Story)=> <div style={{width:360}}><Story/></div>]} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Validation: Story = {args:{error:true,helperText:'필수 입력 항목입니다.',required:true}};
