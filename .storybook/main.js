/** @type { import('@storybook/html-vite').StorybookConfig } */
const config = {
  stories: ['../stories/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/html-vite',
    options: {},
  },
  staticDirs: ['../docs'],
  docs: { autodocs: false },
  async viteFinal(config) {
    if (process.env.NODE_ENV === 'production') {
      config.base = '/susdef-ds/';
    }
    return config;
  },
};

export default config;
