import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fixa a raiz do workspace neste projeto. Sem isso, um package-lock.json
  // em algum diretório acima (ex.: a HOME) faz o Turbopack inferir a raiz
  // errada: CSS defasado no dev e, com o tempo, fork storm (spawn EAGAIN).
  turbopack: {
    root: path.resolve(__dirname),
  },
  // A V02 passou a ser a página principal; o endereço antigo continua valendo.
  async redirects() {
    return [{ source: "/v02", destination: "/", permanent: false }];
  },
};

export default nextConfig;
