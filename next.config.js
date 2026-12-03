/** @type {import('next').NextConfig} */
const supabaseHostnames = new Set([
  'ezlhcvvqaeitbwmocmyf.supabase.co',
  'blgofkjhwrtmhnrakvjx.supabase.co',
]);

if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
  try {
    supabaseHostnames.add(new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname);
  } catch {
    // Ignore invalid URL during non-standard build contexts
  }
}

module.exports = {
  images: {
    remotePatterns: [
      ...Array.from(supabaseHostnames).map((hostname) => ({
        protocol: 'https',
        hostname,
        port: '',
        pathname: '/storage/v1/object/public/**',
      })),
    ],
  },
  experimental: {
    serverComponentsExternalPackages: ['@dropbox/sign'],
  },
  logging: {
    fetches: { fullUrl: false },
  },
};
