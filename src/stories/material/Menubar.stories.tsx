import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Menubar } from '@base-ui/react/menubar';
import { Menu } from '@base-ui/react/menu';

const meta = {
  title: 'Navigation/Menubar',
  parameters: {
    docs: {
      description: { component: '[Menubar 사용 가이드](https://mui.com/material-ui/react-menubar/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: function Example() {
    const [value, setValue] = useState('');
    return (
      <Menubar>
        <Menu.Root>
          <Menu.Trigger>File</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item onClick={() => setValue('New')}>New</Menu.Item>
                <Menu.Item onClick={() => setValue('Open')}>Open</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        <Menu.Root>
          <Menu.Trigger>Edit</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item onClick={() => setValue('Undo')}>Undo</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        <span aria-live="polite">{value}</span>
      </Menubar>
    );
  },
};
