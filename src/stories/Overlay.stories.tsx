import type {Meta,StoryObj} from '@storybook/react-vite';
import {useState} from 'react';
import {Button,Dialog,DialogTitle,DialogContent,DialogContentText,DialogActions,Snackbar,Alert,Tooltip,Popover,Typography,Stack} from '@mui/material';
const meta={title:'Feedback/Overlays'} satisfies Meta;export default meta;type Story=StoryObj<typeof meta>;
function Confirm(){const [open,setOpen]=useState(false);return <><Button variant="outlined" color="error" onClick={()=>setOpen(true)}>삭제</Button><Dialog open={open} onClose={()=>setOpen(false)}><DialogTitle>항목을 삭제할까요?</DialogTitle><DialogContent><DialogContentText>선택한 항목을 목록에서 삭제합니다.</DialogContentText></DialogContent><DialogActions><Button onClick={()=>setOpen(false)}>취소</Button><Button color="error" onClick={()=>setOpen(false)}>삭제</Button></DialogActions></Dialog></>}
export const ConfirmDialog:Story={render:()=> <Confirm/>};
function Toast(){const [open,setOpen]=useState(false);return <><Button variant="contained" onClick={()=>setOpen(true)}>저장</Button><Snackbar open={open} autoHideDuration={2500} onClose={()=>setOpen(false)}><Alert severity="success" onClose={()=>setOpen(false)}>저장되었습니다.</Alert></Snackbar></>}
export const SnackbarMessage:Story={render:()=> <Toast/>};
function Pop(){const [anchor,setAnchor]=useState<HTMLElement|null>(null);return <><Button onClick={e=>setAnchor(e.currentTarget)}>안내 열기</Button><Popover open={!!anchor} anchorEl={anchor} onClose={()=>setAnchor(null)} anchorOrigin={{vertical:'bottom',horizontal:'left'}}><Typography sx={{p:2}}>취득일 기준으로 입력하세요.</Typography></Popover></>}
export const TooltipAndPopover:Story={render:()=> <Stack direction="row" spacing={2}><Tooltip title="신고서 인쇄"><Button>마우스를 올려보세요</Button></Tooltip><Pop/></Stack>};
