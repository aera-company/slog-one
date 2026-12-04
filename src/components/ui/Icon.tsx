/* Ícones de linha (24×24) desenhados para o SLOG ONE. */
export type IconName =
  | "central"
  | "pessoas"
  | "propostas"
  | "operacao"
  | "documentos"
  | "receita"
  | "treinamentos"
  | "ativos"
  | "suprimentos"
  | "financeiro"
  | "ia";

const PATHS: Record<IconName, React.ReactNode> = {
  central: (
    <>
      <rect x="3" y="3" width="8" height="10" rx="1.5" />
      <rect x="13" y="3" width="8" height="6" rx="1.5" />
      <rect x="13" y="11" width="8" height="10" rx="1.5" />
      <rect x="3" y="15" width="8" height="6" rx="1.5" />
    </>
  ),
  pessoas: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.700 6 6" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M16.500 14.200c2.600.300 4.500 2.600 4.500 5.800" />
    </>
  ),
  propostas: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </>
  ),
  operacao: (
    <>
      <path d="M3 15h18l-2 5H5z" />
      <path d="M6 15v-4h5v4M13 15V8h4v7M17 8V4" />
    </>
  ),
  documentos: (
    <>
      <rect x="7" y="3" width="12" height="15" rx="1.5" />
      <path d="M5 7v12.500A1.500 1.500 0 0 0 6.500 21H16M10 8h6M10 12h6" />
    </>
  ),
  receita: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.500l2.800 2.800L16.500 9.500" />
    </>
  ),
  treinamentos: (
    <>
      <circle cx="12" cy="9" r="5.500" />
      <path d="M8.500 13.500L7 21l5-2.500L17 21l-1.500-7.500" />
    </>
  ),
  ativos: (
    <>
      <circle cx="12" cy="12" r="3.200" />
      <path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" />
    </>
  ),
  suprimentos: (
    <>
      <path d="M3 8l9-5 9 5v8l-9 5-9-5z" />
      <path d="M3 8l9 5 9-5M12 13v8" />
    </>
  ),
  financeiro: (
    <>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </>
  ),
  ia: (
    <>
      <path d="M5 5h14v10H10l-5 4z" />
      <path d="M12 7.500l.900 1.800 1.800.900-1.800.900-.900 1.800-.900-1.800-1.800-.900 1.800-.900z" />
    </>
  ),
};

export function Icon({ name, size = 24, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {PATHS[name]}
    </svg>
  );
}
