import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    '../src/stories/!(Business|Display|Navigation|Overlay|Selection).stories.tsx',
    '../src/stories/material/*.stories.tsx',
  ],
  addons: ['@storybook/addon-docs'],
  framework: { name: '@storybook/react-vite', options: {} },
};

export default config;
