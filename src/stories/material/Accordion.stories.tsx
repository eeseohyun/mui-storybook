import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const meta = {
  title: 'Surfaces/Accordion',
  component: M.Accordion,
  parameters: {
    docs: {
      description: {
        component: '[Accordion 사용 가이드](https://mui.com/material-ui/react-accordion/)',
      },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Accordion>
      <M.AccordionSummary id="details-header" aria-controls="details-content" expandIcon={<AddIcon />}>
        Item details
      </M.AccordionSummary>
      <M.AccordionDetails>Stock is updated after each delivery.</M.AccordionDetails>
    </M.Accordion>
  ),
};
