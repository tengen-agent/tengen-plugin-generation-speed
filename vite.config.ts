import tailwindcss from "@tailwindcss/vite";
import { tengenPluginFederation } from "@tengen-agent/plugin-vite";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		tailwindcss(),
		tengenPluginFederation({
			name: "generation_speed",
			entry: "./src/index.tsx",
			// 宿主设计系统组件（@tengen-agent/ui）由应用单例提供，不打进插件包。
			hostUi: true,
		}),
	],
	oxc: { jsx: { runtime: "automatic", importSource: "react" } },
});
