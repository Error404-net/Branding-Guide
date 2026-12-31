import '../src/tokens.css';
import theme from './theme';

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    docs: { theme },
    controls: { matchers: { color: /(background|color)$/i } },
    backgrounds: {
      options: {
        surface: { name: 'Surface', value: '#231451' },
        deep: { name: 'Surface deep', value: '#170C38' },
        raised: { name: 'Surface raised', value: '#1C1044' },
        // Machine and Machine Night are real brand surfaces, not debug views.
        machine: { name: 'Machine', value: '#FFFFFF' },
        'machine-night': { name: 'Machine Night', value: '#000000' },
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'surface' } },
};

export default preview;
