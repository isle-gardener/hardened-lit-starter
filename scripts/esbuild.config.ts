import { build, context, type BuildOptions } from 'esbuild';
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { buildEntry, buildTarget, dev, prod, assets, renderPages } from './build-config.ts';

const options: BuildOptions = {
  entryPoints: [buildEntry],
  bundle: true,
  target: buildTarget,
};

if (process.argv.includes('--dev')) {
  const ctx = await context({
    ...options,
    outfile: dev.bundlePath,
    banner: {
      js: "new EventSource('/esbuild').addEventListener('change', () => location.reload());"
    }
  });
  await ctx.watch();
  await ctx.serve({ servedir: dev.serverDir, host: dev.serverHost, port: dev.serverPort });
} else {
  rmSync(prod.outDir, { recursive: true, force: true });
  await build({ ...options, minify: true, outfile: prod.bundlePath });
  cpSync(assets.source.css, assets.target.css);
  // Template path comes from build-config constants, not user input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  const template = readFileSync(assets.source.html, 'utf8');
  for (const page of renderPages(template)) {
    mkdirSync(page.dir, { recursive: true });
    writeFileSync(page.file, page.html);
  }
}
