import Link from "next/link";
import { lock } from "@/app/condicao-comercial/actions";
import { SymbolMark } from "@/components/commercial/SymbolMark";

export function CommercialHeader({ back }: { back?: { href: string; label: string } }) {
  return (
    <header className="relative z-10 mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-6 md:px-10">
      <Link href="/" className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[15px] tracking-[-0.02em] text-white">
        <span className="h-6 w-6">
          <SymbolMark />
        </span>
        SLOG ONE
      </Link>
      <div className="flex items-center gap-2">
        {back && (
          <Link href={back.href} className="v2-mono rounded-full border border-white/30 whitespace-nowrap px-4 py-2 text-[11px] text-white/80 transition-colors hover:bg-white hover:text-[#082c9c]">
            <span aria-hidden className="sm:hidden">← </span>
            <span className="hidden sm:inline">{back.label}</span>
            <span className="sm:hidden">Voltar</span>
          </Link>
        )}
        <form action={lock}>
          <button type="submit" className="v2-mono rounded-full border border-white/30 whitespace-nowrap px-4 py-2 text-[11px] text-white/80 transition-colors hover:bg-white hover:text-[#082c9c]">
            <span className="hidden sm:inline">Fechar acesso</span>
            <span className="sm:hidden">Sair</span>
          </button>
        </form>
      </div>
    </header>
  );
}
