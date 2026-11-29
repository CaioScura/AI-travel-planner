import { navLinks } from "@/app/lib/content";
import { ButtonLink } from "../ui/Button";
import { floatingCard, LogoLink } from "../ui/Logo";

export function NavBar(){
    return(
        <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 p-4 md:px-6">
            <LogoLink />

            <nav className={`${floatingCard} flex h-14 items-center gap-1 p-1.5`}>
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
