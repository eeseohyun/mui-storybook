import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
} from '@mui/lab';

const meta = { title: 'Lab/Timeline', component: Timeline } satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <Timeline position="alternate">
      {['Created', 'Reviewed', 'Published'].map((label, index) => (
        <TimelineItem key={label}>
          <TimelineSeparator>
            <TimelineDot color="primary" />
            {index < 2 && <TimelineConnector />}
          </TimelineSeparator>
          <TimelineContent>{label}</TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  ),
};
