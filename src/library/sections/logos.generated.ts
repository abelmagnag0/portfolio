// GERADO por `scripts/prepare-logos.mjs` — não edite à mão.
// Rode `pnpm logos` para regerar as imagens e este arquivo juntos.

export type ProjectLogo = { src: string; width: number; height: number };

export const PROJECT_LOGOS = {
  "aguia-logistica": { src: '/projects/aguia-logistica/logo-trim.avif', width: 162, height: 128 },
  "bittencourt": { src: '/projects/bittencourt/logo-trim.avif', width: 542, height: 128 },
  "cge": { src: '/projects/cge/logo-trim.avif', width: 308, height: 128 },
  "cursology": { src: '/projects/cursology/logo-trim.avif', width: 424, height: 128 },
  "eumilitar": { src: '/projects/eumilitar/logo-trim.avif', width: 120, height: 128 },
  "extreme-digital": { src: '/projects/extreme-digital/logo-trim.avif', width: 346, height: 128 },
  "prodigio": { src: '/projects/prodigio/logo-trim.avif', width: 172, height: 128 },
  "proenem": { src: '/projects/proenem/logo-trim.avif', width: 322, height: 128 },
  "promedicina": { src: '/projects/promedicina/logo-trim.avif', width: 128, height: 128 },
  "proraiz": { src: '/projects/proraiz/logo-trim.avif', width: 294, height: 128 },
  "raiz": { src: '/projects/raiz/logo-trim.avif', width: 106, height: 128 },
} as const satisfies Record<string, ProjectLogo>;
