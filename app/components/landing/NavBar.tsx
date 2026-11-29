import Link from "next/link";
import { navLinks } from "@/app/lib/content";
import { ButtonLink } from "../ui/Button";
import { Logo } from "../ui/Logo";

//sombra dos "cartões" brancos da navbar
const card = "rounded-2xl bg-white shadow-[0_1px_3px_rgb(60_64_67/0.12),0_8px_24px_-12px_rgb(60_64_67/0.25)]";

export function NavBar(){
    return(
        <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 p-4 md:px-6">
            <Link href="/" aria-label="Início" className={`${card} flex h-14 items-center px-4`}>
                <Logo/>
            </Link>

            <nav className={`${card} flex h-14 items-center gap-1 p-1.5`}>
                <ul className="hidden items-center md:flex">
                    {navLinks.map((l) => (
                        <li key={l.panel}>
                        <button
                            popoverTarget={l.panel}
                            className="rounded-xl px-4 py-2 text-[15px] text-ink-soft transition-colors hover:bg-black/[0.04] hover:text-ink"
                        >
                            {l.label}
                        </button>
                        </li>
                    ))}
                </ul>

                <ButtonLink href="/planejar" className="rounded-xl!">
                    Começar
                </ButtonLink>
            </nav>
        </header>
    );
}
