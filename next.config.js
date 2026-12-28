/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        // One canonical host: www served a full duplicate of the site.
        source: '/:path*',
        has: [{ type: 'host', value: 'www.authorizer.dev' }],
        destination: 'https://authorizer.dev/:path*',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
