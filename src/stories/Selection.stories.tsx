import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Autocomplete, TextField, FormControl, InputLabel, Select, MenuItem, FormLabel, RadioGroup, Radio, FormControlLabel, Stack, ToggleButton, ToggleButtonGroup, Rating } from '@mui/material';
const meta={title:'Inputs/Selection'} satisfies Meta; export default meta; type Story=StoryObj<typeof meta>;
export const Dropdown:Story={render:()=> <FormControl size="small" sx={{width:280}}><InputLabel id="kind">주택 구분</InputLabel><Select labelId="kind" label="주택 구분" defaultValue="apt"><MenuItem value="apt">아파트</MenuItem><MenuItem value="office">오피스텔</MenuItem><MenuItem value="house">단독주택</MenuItem></Select></FormControl>};
export const SearchAutocomplete:Story={render:()=> <Autocomplete options={['서울특별시','경기도','부산광역시','인천광역시']} sx={{width:320}} renderInput={p=><TextField {...p} label="소재지 검색"/>}/>};
export const RadioButtons:Story={render:()=> <FormControl><FormLabel>국민주택 여부</FormLabel><RadioGroup row defaultValue="yes"><FormControlLabel value="yes" control={<Radio/>} label="예"/><FormControlLabel value="no" control={<Radio/>} label="아니오"/></RadioGroup></FormControl>};
function Toggles(){const [v,setV]=useState('all');return <ToggleButtonGroup exclusive value={v} onChange={(_,next)=>{if(next!==null)setV(next)}} size="small"><ToggleButton value="all">전체</ToggleButton><ToggleButton value="done">완료</ToggleButton><ToggleButton value="pending">미완료</ToggleButton></ToggleButtonGroup>}
export const ToggleButtons:Story={render:()=> <Toggles/>};
export const RatingInput:Story={render:()=> <Stack><Rating defaultValue={3.5} precision={0.5}/></Stack>};
