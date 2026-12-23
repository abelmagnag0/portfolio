import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Export estático para gerar a pasta 'out/' conforme PORTFOLIO_SETUP_DEPLOY.md
  output: 'export',
  // Evita warning de lockfiles em diretórios acima (monorepo, home etc.)
  outputFileTracingRoot: __dirname,
  images: {
    // Desativa otimização server-side para compatibilidade com export estático
    unoptimized: true,
  },
  experimental: {
    // Necessário porque o app tem múltiplos root layouts (route groups (pt)/(en)):
    // sem um layout único, o 404 global precisa renderizar seu próprio <html>.
    globalNotFound: true,
  },
};

// Em `next dev` o export estático não existe: `/api/*` não é servido pela
// mesma origem, então o admin não acha o /api/config e o login fica
// "não configurado". Aqui o dev server faz proxy de `/api/*` para a API
// publicada (CloudFront), o que mantém tudo same-origin no navegador — sem
// precisar de CORS na API. `output: export` não aceita rewrites, então isso
// vale só em desenvolvimento (`next build` roda com NODE_ENV=production).
if (process.env.NODE_ENV === 'development') {
  const apiTarget = (process.env.API_PROXY_TARGET ?? 'https://abel.dev.br').replace(/\/$/, '');
  nextConfig.rewrites = async () => [
    {
      source: '/api/:path*',
      destination: `${apiTarget}/api/:path*`,
    },
  ];
}

export default nextConfig;
