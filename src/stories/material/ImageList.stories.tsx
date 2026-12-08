import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Layout/Image List',
  component: M.ImageList,
  parameters: {
    docs: {
      description: {
        component: '[Image List 사용 가이드](https://mui.com/material-ui/react-image-list/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.ImageList cols={3} rowHeight={120} sx={{ maxWidth: 560 }}>
      {['oak', 'maple', 'birch'].map((item) => (
        <M.ImageListItem key={item}>
          <img
            src={'https://picsum.photos/seed/' + item + '/400/260'}
            alt={item + ' gallery sample'}
            loading="lazy"
          />
        </M.ImageListItem>
      ))}
    </M.ImageList>
  ),
};
