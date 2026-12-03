/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep old links working after pages were renamed.
  async redirects() {
    return [
      { source: '/chapters', destination: '/projects', permanent: true },
      { source: '/chapters/uf', destination: '/projects/uri', permanent: true },
      {
        source: '/chapters/ucf',
        destination: '/projects/interfaith-bridges',
        permanent: true,
      },
      {
        source: '/projects/ccai',
        destination: '/projects/interfaith-bridges',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
