import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'MUI Workbench',
    brandUrl: '?path=/story/overview-start-here--welcome',
    brandTarget: '_self',
    colorPrimary: '#1558b0',
    colorSecondary: '#1558b0',
    appBg: '#f5f7fa',
    appBorderColor: '#dce3ed',
    barBg: '#ffffff',
  }),
});
