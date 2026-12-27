/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Oude adres van de spoedontruiming-pagina
      { source: "/ontruimen/snel-ontruimen", destination: "/ontruimen/spoedontruiming", permanent: true },
      // De wijkpagina's bestaan niet meer: door naar de stad
      { source: "/woningontruiming/:stad/:wijk", destination: "/woningontruiming/:stad", permanent: true },
    ];
  },
};
export default nextConfig;
