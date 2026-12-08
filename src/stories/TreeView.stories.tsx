import type { Meta, StoryObj } from '@storybook/react-vite';
import { RichTreeView } from '@mui/x-tree-view/RichTreeView';

const meta = { title: 'MUI X/Tree View', component: RichTreeView } satisfies Meta;
export default meta;

const items = [
  {
    id: 'src',
    label: 'src',
    children: [
      { id: 'components', label: 'components' },
      { id: 'stories', label: 'stories' },
    ],
  },
  { id: 'package', label: 'package.json' },
];

export const Basic: StoryObj = {
  render: () => <RichTreeView items={items} defaultExpandedItems={['src']} />,
};

export const CheckboxSelection: StoryObj = {
  render: () => (
    <RichTreeView items={items} defaultExpandedItems={['src']} multiSelect checkboxSelection />
  ),
};
