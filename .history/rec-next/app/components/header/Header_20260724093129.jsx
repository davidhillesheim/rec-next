import Image from "next/image";
import Link from "next/link";

export default function Header() {
    return (
        <header className="border-b border-zinc-200 bg-white">
            <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-10">
            <Link href="/" className="flex items-center gap-4">
                <Image src="/logo-weg.png" alt="Logo WEG" width={100} height={120} className="h-9 w-auto"/>
                <span className="h-8 w-px bg-zinc-300"></span>
                <span className="text-sm font-bold uppercase tracking-[0.22em] text-zinc-700">Warehouse</span>
            </Link>
            <nav className="flex items-center gap-7 text-sm font-semibold">
                <Link href="/" className="text-zinc-600 hover:text-blue-800 focus:text-blue-800">Painel</Link>
                <Link href="/sobre" className="text-zinc-600 hover:text-blue-800 selected:text-blue-800">Sobre o sistema</Link>
            </nav>
            </div>
        </header>
    );
}