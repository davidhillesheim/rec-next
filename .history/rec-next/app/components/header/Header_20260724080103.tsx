import Image from "next/image";

export default function Header() {
    return (
        <>
                    <head>
              <meta charset="UTF-8" />
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <meta name="description" content="Painel demonstrativo do almoxarifado vertical da WEG.">
              <title>WEG Warehouse | Painel de Ocupação</title>
              <script src="https://cdn.tailwindcss.com"></script>
              <link rel="preconnect" href="https://fonts.googleapis.com">
              <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
              <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Roboto+Mono:wght@500;600;700&display=swap" rel="stylesheet">
              <style>
                body { font-family: Inter, sans-serif; }
                .mono { font-family: "Roboto Mono", monospace; }
              </style>
            </head>
            <header className="border-b border-zinc-200 bg-white">
                <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-10">
                <a href="" className="flex items-center gap-4">
                    <Image src="/logo-weg.png" alt="Logo WEG" width={100} height={120} className="h-9 w-auto"/>
                    <span className="h-8 w-px bg-zinc-300"></span>
                    <span className="text-sm font-bold uppercase tracking-[0.22em] text-zinc-700">Warehouse</span>
                </a>
                <nav className="flex items-center gap-7 text-sm font-semibold">
                    <a href="" className="text-blue-800">Painel</a>
                    <a href="/sobre" className="text-zinc-600 hover:text-blue-800">Sobre o sistema</a>
                </nav>
                </div>
            </header>
        </>

    );
}