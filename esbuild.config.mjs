import * as esbuild from "esbuild";

const production = process.argv.includes("--production");
const watch = process.argv.includes("--watch");

async function main() {
  const ctx = await esbuild.context({
    entryPoints: ["main.ts"],
    bundle: true,
    format: "cjs",
    target: "es2018",
    outfile: "main.js", // ← Вывод в корень проекта
    external: ["obsidian"],
    loader: { ".md": "text" },
    logLevel: "silent",
    plugins: [
      /* add to the end of plugins array */
    ],
  });

  if (watch) {
    await ctx.watch();
  } else {
    await ctx.rebuild();
    await ctx.dispose();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
