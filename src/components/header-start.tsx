import Image from "next/image";
import Link from "next/link";
import MobileNav from "./mobile-nav";

// Left side of the top bar: menu button, then the logo. The logo has a fixed height and never shrinks.
export default function HeaderStart({ home, links, ru = false }: { home: string; links: [string, string][]; ru?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
      <MobileNav links={links} {...(ru && { label: "Меню", closeLabel: "Закрыть меню" })} />
      <Link href={home} className="block shrink-0">
        <Image src="/logos/logo-white-transparent.png" alt="Dan's Events" width={200} height={23} className="h-[22px] w-auto sm:h-7 lg:h-[22px] xl:h-7" priority />
      </Link>
    </div>
  );
}
