import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center px-5 py-6 sm:px-8">
      <Link href="/">
        <Logo />
      </Link>
    </header>
  );
}
