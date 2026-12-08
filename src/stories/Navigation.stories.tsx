import type {Meta,StoryObj} from '@storybook/react-vite';
import {useState} from 'react';
import {AppBar,Toolbar,Typography,Button,Tabs,Tab,Box,Breadcrumbs,Link,Stepper,Step,StepLabel,Menu,MenuItem,Drawer,List,ListItemButton,ListItemText} from '@mui/material';
const meta={title:'Navigation/Patterns'} satisfies Meta;export default meta;type Story=StoryObj<typeof meta>;
function TabDemo(){const [v,setV]=useState(0);return <><Tabs value={v} onChange={(_,n)=>setV(n)}>{['신고인','양도주택','임대내역'].map(t=><Tab key={t} label={t}/>)}</Tabs><Box sx={{p:2}}>{['신고인 정보','양도 주택 정보','장기임대주택 정보'][v]}</Box></>}
export const TabNavigation:Story={render:()=> <TabDemo/>};
export const Breadcrumb:Story={render:()=> <Breadcrumbs><Link component="button">홈</Link><Link component="button">양도소득세</Link><Typography>신고서 작성</Typography></Breadcrumbs>};
function Steps(){const [s,setS]=useState(0);return <><Stepper activeStep={s}>{['기본 정보','내역 입력','검토 및 저장'].map(x=><Step key={x}><StepLabel>{x}</StepLabel></Step>)}</Stepper><Box sx={{mt:2}}><Button disabled={s===0} onClick={()=>setS(s-1)}>이전</Button><Button disabled={s===2} onClick={()=>setS(s+1)}>다음</Button></Box></>}
export const StepperNavigation:Story={render:()=> <Steps/>};
function MenuDemo(){const [a,setA]=useState<HTMLElement|null>(null);return <><Button variant="outlined" onClick={e=>setA(e.currentTarget)}>작업 메뉴</Button><Menu anchorEl={a} open={!!a} onClose={()=>setA(null)}>{['저장','인쇄','닫기'].map(x=><MenuItem key={x} onClick={()=>setA(null)}>{x}</MenuItem>)}</Menu></>}
export const MenuNavigation:Story={render:()=> <MenuDemo/>};
function Shell(){const [open,setOpen]=useState(false);return <><AppBar position="static"><Toolbar><Button color="inherit" onClick={()=>setOpen(true)}>메뉴</Button><Typography>세무 업무 시스템</Typography></Toolbar></AppBar><Drawer open={open} onClose={()=>setOpen(false)}><List sx={{width:240}}>{['신고서 작성','신고 내역','설정'].map(t=><ListItemButton key={t} onClick={()=>setOpen(false)}><ListItemText primary={t}/></ListItemButton>)}</List></Drawer></>}
export const AppBarAndDrawer:Story={render:()=> <Shell/>};
