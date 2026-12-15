import { build, context, type BuildOptions } from 'esbuild';
import { cpSync, rmSync } from 'node:fs';
import { buildEntry, buildTarget, dev, prod, assets } from './build-config.ts';
import { buildDefines } from './env.ts';

const options: BuildOptions = {
  entryPoints: [buildEntry],
  bundle: true,
  target: buildTarget,
  define: { ...buildDefines }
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
  cpSync(assets.source.html, assets.target.html);
}
