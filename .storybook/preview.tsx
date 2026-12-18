import type { Preview } from "@storybook/nextjs-vite";
import "@fontsource-variable/inter";
import "@fontsource-variable/sora";
import "@fontsource-variable/jetbrains-mono";
import "../src/app/globals.css";

// Every primitive in both modes: the toolbar switches dark and light, as the product does.
const preview: Preview = {
  globalTypes: { mode: { description: "Mode", toolbar: { items: ["dark", "light"], dynamicTitle: true }, defaultValue: "dark" } },
  decorators: [(Story, ctx) => { document.documentElement.dataset.mode = ctx.globals.mode; return <div style={{ background: "var(--qq-surface)", color: "var(--qq-text)", padding: 24 }}><Story /></div>; }],
  parameters: { layout: "fullscreen" },
};
export default preview;
