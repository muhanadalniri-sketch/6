import withPWA from 'next-pwa';

const isDev = process.env.NODE_ENV === 'development';

const withPWAConfig = withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: isDev,
  fallbacks: { document: '/offline' }
});

export default withPWAConfig({
  images: { unoptimized: true },
  output: 'export'
});
