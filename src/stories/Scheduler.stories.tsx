import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@mui/material';
import { EventCalendar } from '@mui/x-scheduler/event-calendar';
import type { SchedulerEvent } from '@mui/x-scheduler/models';

const meta = { title: 'MUI X/Scheduler', component: EventCalendar } satisfies Meta;
export default meta;

const initialEvents: SchedulerEvent[] = [
  { id: 'planning', title: 'Sprint planning', start: '2026-01-12T10:00:00', end: '2026-01-12T11:00:00' },
  { id: 'review', title: 'Design review', start: '2026-01-14T14:00:00', end: '2026-01-14T15:00:00' },
];

export const Basic: StoryObj = {
  render: function CalendarExample() {
    const [events, setEvents] = useState(initialEvents);
    return (
      <Box sx={{ height: 640 }}>
        <EventCalendar
          events={events}
          onEventsChange={setEvents}
          defaultVisibleDate={new Date(2026, 0, 12)}
        />
      </Box>
    );
  },
};
