import Image from "next/image";
import Link from "next/link";
import { Analitica } from "@/components/Analitica";

export default function LayoutEn({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en" className="flex flex-1 flex-col">
      <header className="border-b-2 border-b-verde-boton bg-superficie">
        <div className="mx-auto flex max-w-[1100px] items-center gap-3 px-4 py-2">
          <Link href="/en" className="flex items-center gap-2" aria-label="Chollesla, home">
            <Image src="/icon.svg" alt="" width={36} height={36} priority />
            <span className="font-display text-xl font-bold uppercase tracking-[0.12em]">chollesla</span>
          </Link>
          <nav aria-label="Language" className="ml-auto flex gap-4 text-sm font-medium">
            <Link href="/en" className="hover:underline">Guides</Link>
            <a href="https://t.me/TeslaAccessoriesDeals" target="_blank" rel="noopener" className="hover:underline">Telegram deals</a>
            <Link href="/" hrefLang="es" lang="es" className="text-texto-suave hover:underline">Español</Link>
          </nav>
        </div>
      </header>
      <div className="flex flex-1 flex-col">{children}</div>
      <footer className="border-t border-borde bg-superficie px-4 py-6 text-sm text-texto-suave">
        <div className="mx-auto flex max-w-[1100px] flex-col gap-2">
          <p>Chollesla is not an official Tesla website and is not affiliated with Tesla, Inc.</p>
          <p>Store links are affiliate links: Chollesla may earn a commission if you buy, at no extra cost to you.</p>
          <p>Prices are checked automatically and can change at any time; the store price at checkout is the one that applies.</p>
        </div>
      </footer>
      <Analitica />
    </div>
  );
}
