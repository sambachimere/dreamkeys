/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["ezlhcvvqaeitbwmocmyf.supabase.co"],
  },
  webpack: (config) => {
    let modularizeImports = null;
    config.module.rules.some((rule) =>
      rule.oneOf?.some((oneOf) => {
        modularizeImports = oneOf?.use?.options?.nextConfig?.modularizeImports;
        return modularizeImports;
      })
    );
    if (modularizeImports?.["@headlessui/react"]) delete modularizeImports["@headlessui/react"];
    return config;
  },
  // experimental: {
  //   appDir: true,
  // },
  env: {
    HERE_API_KEY: "FFwBozq-XwVrBum7-NZQfQSoVrFB_8P6qYc70l_5aDY",
  },
};

module.exports = nextConfig;
