import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';

const meta = { title: 'MUI X/Charts', component: BarChart } satisfies Meta;
export default meta;

const months = ['Jan', 'Feb', 'Mar', 'Apr'];
const quantities = [24, 38, 31, 52];

export const Bar: StoryObj = {
  render: () => (
    <BarChart height={280} xAxis={[{ data: months }]} series={[{ data: quantities, label: 'Orders' }]} />
  ),
};

export const Line: StoryObj = {
  render: () => (
    <LineChart
      height={280}
      xAxis={[{ scaleType: 'point', data: months }]}
      series={[{ data: quantities, label: 'Orders' }]}
    />
  ),
};

export const Pie: StoryObj = {
  render: () => (
    <PieChart
      height={280}
      series={[
        {
          data: [
            { id: 'open', value: 24, label: 'Open' },
            { id: 'closed', value: 52, label: 'Closed' },
          ],
        },
      ]}
    />
  ),
};
