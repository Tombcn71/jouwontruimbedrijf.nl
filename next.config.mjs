/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Oude adres van de spoedontruiming-pagina
      { source: "/ontruimen/snel-ontruimen", destination: "/ontruimen/spoedontruiming", permanent: true },
    ];
  },
};
export default nextConfig;
