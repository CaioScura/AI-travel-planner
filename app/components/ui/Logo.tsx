import Image from "next/image";

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <Image src="/images/logo/logo-trip-mind.png" alt="" width={30} height={30} priority />
      {/* "Trip" escuro + "Mind" azul */}
      <span className="text-lg font-semibold tracking-tight">
        Trip<span className="text-gmap-blue">Mind</span>
      </span>
    </span>
  );
}
