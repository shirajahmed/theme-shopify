const esbuild = require('esbuild');

const isWatch = process.argv.includes('--watch');

const shared = {
  bundle: true,
  minify: !isWatch,
  sourcemap: isWatch,
  target: ['es2017'],
  outdir: './assets',
  format: 'esm',
  define: {
    'process.env.NODE_ENV': JSON.stringify(isWatch ? 'development' : 'production'),
  },
  plugins: [
    {
      name: 'rebuild-log',
      setup(build) {
        build.onEnd(result => {
          if (result.errors.length) console.error('[esbuild] Build failed:', result.errors);
          else console.log(`[esbuild] Rebuilt at ${new Date().toLocaleTimeString()}`);
        });
      },
    },
  ],
};

// alpine-init: bundles Alpine + all theme Alpine components atomically (~76kb)
const alpineBundle = { ...shared, entryPoints: { 'alpine-init': './scripts/alpine-init.ts' } };

// theme: global utilities, no Alpine
const themeBundle = { ...shared, entryPoints: { theme: './scripts/theme.ts' } };

const builds = [alpineBundle, themeBundle];

if (isWatch) {
  Promise.all(builds.map(opts => esbuild.context(opts).then(ctx => ctx.watch()))).then(() =>
    console.log('[esbuild] Watching for changes...')
  );
} else {
  Promise.all(builds.map(opts => esbuild.build(opts))).catch(() => process.exit(1));
}
