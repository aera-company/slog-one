/* Filme da hero V02: quatro planos (imagens ilustrativas geradas no Magnific,
   Kling 2.5), montados com fusão e emenda sem corte. Tempos em segundos. */
export const HERO_FILM = {
  src: "/media/v02/hero-film.mp4",
  srcMobile: "/media/v02/hero-film-vertical.mp4",
  poster: "/media/v02/hero-film-poster.webp",
  posterMobile: "/media/v02/hero-film-poster-vertical.webp",
  duration: 16.4,
  shots: [
    { start: 0, label: "Offshore", cotaA: "Operação DEMO-0042", cotaB: "Unidade em operação · dia 12 de 30" },
    { start: 3.85, label: "Equipe", cotaA: "Equipe em campo", cotaB: "8 profissionais · qualificações em dia" },
    { start: 7.95, label: "Tanque", cotaA: "Tanque 15 · 200 m³", cotaB: "Espaço confinado · permissão de trabalho ativa" },
    { start: 12.05, label: "Hidrojateamento", cotaA: "OS diária em registro", cotaB: "7,5 m³ removidos hoje" },
  ],
} as const;
