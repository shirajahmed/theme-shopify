const esbuild = require('esbuild');

const isWatch = process.argv.includes('--watch');

const entries = {
  theme: './scripts/theme.ts',
  'alpine-init': './scripts/alpine-init.ts',
  'cart-drawer': './scripts/cart-drawer.ts',
  'predictive-search': './scripts/predictive-search.ts',
  'product-gallery': './scripts/product-gallery.ts',
  'collection-filters': './scripts/collection-filters.ts',
  'quick-view': './scripts/quick-view.ts',
};

const buildOptions = {
  entryPoints: entries,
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
          if (result.errors.length) {
            console.error('[esbuild] Build failed:', result.errors);
          } else {
            console.log(`[esbuild] Rebuilt at ${new Date().toLocaleTimeString()}`);
          }
        });
      },
    },
  ],
};

if (isWatch) {
  esbuild.context(buildOptions).then(ctx => {
    ctx.watch();
    console.log('[esbuild] Watching for changes...');
  });
} else {
  esbuild.build(buildOptions).catch(() => process.exit(1));
}
