import type { StorybookConfig } from "@storybook/nextjs-vite";
import tailwindcss from "@tailwindcss/vite";
const config: StorybookConfig = {
  stories: ["../src/stories/**/*.stories.tsx"],
  framework: { name: "@storybook/nextjs-vite", options: {} },
  async viteFinal(c) { c.plugins = [...(c.plugins ?? []), tailwindcss()]; return c; },
};
export default config;
