/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  // Preserve trailing slashes — GAR's indexed URLs all have them
  // (e.g. /bullet-popping/, /asset-recovery/). Without this, Next 15
  // emits a 308 that strips the slash, which would move every GAR
  // URL and tank the existing rankings.
  trailingSlash: true,
}
module.exports = nextConfig
