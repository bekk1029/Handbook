/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ufshsdbdpiovdmfypmxz.supabase.co",
      },
    ],
  },
};

export default nextConfig;
