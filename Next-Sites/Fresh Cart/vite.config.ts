import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
      images: { optimizer: imagesOptimizer() },

      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
  ],
});
