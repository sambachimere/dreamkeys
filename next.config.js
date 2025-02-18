/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ezlhcvvqaeitbwmocmyf.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'blgofkjhwrtmhnrakvjx.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  experimental: {
    serverComponentsExternalPackages: ['@dropbox/sign'],
    // Used to guard against accidentally leaking SANITY_API_READ_TOKEN to the browser
    taint: true,
  },
  env: {
    HERE_API_KEY: 'FFwBozq-XwVrBum7-NZQfQSoVrFB_8P6qYc70l_5aDY',
  },
  logging: {
    fetches: { fullUrl: false },
  },
};
