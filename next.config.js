/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ezlhcvvqaeitbwmocmyf.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  experimental: {
    serverComponentsExternalPackages: ["@dropbox/sign"],
  },
  // webpack: (config) => {
  //   let modularizeImports = null;
  //   config.module.rules.some((rule) =>
  //     rule.oneOf?.some((oneOf) => {
  //       modularizeImports = oneOf?.use?.options?.nextConfig?.modularizeImports;
  //       return modularizeImports;
  //     })
  //   );
  //   if (modularizeImports?.["@headlessui/react"]) delete modularizeImports["@headlessui/react"];
  //   return config;
  // },
  env: {
    HERE_API_KEY: "FFwBozq-XwVrBum7-NZQfQSoVrFB_8P6qYc70l_5aDY",
  },
};

module.exports = nextConfig;
