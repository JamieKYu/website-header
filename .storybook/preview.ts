import type { Preview } from '@storybook/react-webpack5';
import '@jamiekyu/website-theme/dist/theme.css';
import '../dist/header.css';
import './preview.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export default preview;