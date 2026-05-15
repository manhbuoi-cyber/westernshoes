/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Cấp quyền cho domain chứa ảnh hstatic
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'file.hstatic.net',
      },
    ],
  },
};

export default nextConfig;