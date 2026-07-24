import Image from "next/image";

export default function Home() {
  return (
    <!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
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
<body class="min-h-screen bg-zinc-100 text-zinc-900">
  <header class="border-b border-zinc-200 bg-white">
    <div class="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-10">
      <a href="index.html" class="flex items-center gap-4">
        <img src="assets/img/logo-weg.png" alt="Logo WEG" class="h-9 w-auto">
        <span class="h-8 w-px bg-zinc-300"></span>
        <span class="text-sm font-bold uppercase tracking-[0.22em] text-zinc-700">Warehouse</span>
      </a>
      <nav class="flex items-center gap-7 text-sm font-semibold">
        <a href="index.html" class="text-blue-800">Painel</a>
        <a href="sobre.html" class="text-zinc-600 hover:text-blue-800">Sobre o sistema</a>
      </nav>
    </div>
  </header>

  <main class="mx-auto max-w-[1440px] px-6 py-8 lg:px-10">
    <section class="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        <p class="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-blue-800">Almoxarifado vertical 3D</p>
        <h1 class="text-3xl font-extrabold tracking-tight lg:text-4xl">Monitoramento de ocupação</h1>
        <p class="mt-3 max-w-3xl text-sm leading-6 text-zinc-600">Acompanhe a capacidade das posições de armazenamento, identifique riscos e consulte os materiais armazenados.</p>
      </div>
    </section>

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article class="border border-zinc-200 bg-white p-6 shadow-sm">
        <div class="flex items-start justify-between">
          <p class="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Posições totais</p>
          <span class="h-2 w-2 bg-blue-800"></span>
        </div>
        <p class="mono mt-5 text-5xl font-semibold text-blue-800">24</p>
        <p class="mt-2 text-xs text-zinc-500">4 corredores ativos</p>
      </article>
      <article class="border border-zinc-200 bg-white p-6 shadow-sm">
        <div class="flex items-start justify-between">
          <p class="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Ocupação média</p>
          <span class="h-2 w-2 bg-emerald-600"></span>
        </div>
        <p class="mono mt-5 text-5xl font-semibold text-emerald-600">60.9<span class="ml-1 text-xl text-zinc-500">%</span></p>
        <p class="mt-2 text-xs text-zinc-500">8.251,5 kg / 13.900 kg</p>
      </article>
      <article class="border border-zinc-200 bg-white p-6 shadow-sm">
        <div class="flex items-start justify-between">
          <p class="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Posições em risco</p>
          <span class="h-2 w-2 bg-amber-400"></span>
        </div>
        <p class="mono mt-5 text-5xl font-semibold text-amber-500">10</p>
        <p class="mt-2 text-xs text-zinc-500">Status Atenção + Crítico</p>
      </article>
      <article class="border border-zinc-200 bg-white p-6 shadow-sm">
        <div class="flex items-start justify-between">
          <p class="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Alertas críticos</p>
          <span class="h-2 w-2 bg-rose-600"></span>
        </div>
        <p class="mono mt-5 text-5xl font-semibold text-rose-600">1</p>
        <p class="mt-2 text-xs text-zinc-500">Ocupação maior ou igual a 90%</p>
      </article>
    </section>

    <section class="mt-6 grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(320px,0.95fr)]">
      <article class="border border-zinc-200 bg-white shadow-sm">
        <header class="flex flex-col justify-between gap-5 border-b border-zinc-200 p-5 lg:flex-row lg:items-center">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Almoxarifado vertical 3D</p>
            <h2 class="mt-1 text-xl font-extrabold">Mapa de calor · Ocupação por posição</h2>
          </div>
          <div class="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
            <span>Ocupação</span>
            <div class="flex h-5 w-48 overflow-hidden"><i class="flex-1 bg-emerald-500"></i><i class="flex-1 bg-green-500"></i><i class="flex-1 bg-amber-400"></i><i class="flex-1 bg-orange-500"></i><i class="flex-1 bg-rose-600"></i><i class="flex-1 bg-rose-800"></i></div>
            <span>0%</span><span>100%</span>
          </div>
        </header>

        <div class="overflow-x-auto p-5">
          <div class="min-w-[820px] border-l border-t border-zinc-200">
            <div class="grid grid-cols-[96px_repeat(4,minmax(160px,1fr))]">
              <div class="border-b border-r border-zinc-200 bg-white px-3 py-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">Nível</div>
              <div class="border-b border-r border-zinc-200 px-3 py-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">Corredor A</div>
              <div class="border-b border-r border-zinc-200 px-3 py-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">Corredor B</div>
              <div class="border-b border-r border-zinc-200 px-3 py-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">Corredor C</div>
              <div class="border-b border-r border-zinc-200 px-3 py-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">Corredor D</div>

              <!-- Todos os links levam para uma página única genérica. Na versão Next.js, os estudantes deverão gerar os links dinamicamente. -->
              <div class="flex items-center justify-center border-b border-r border-zinc-200 bg-zinc-50 text-xs font-bold">Nível 06</div>
              <a href="posicao.html" class="border-b border-r border-white bg-amber-400 p-5 text-center text-white hover:brightness-95"><span class="mono block text-xs font-bold">A1-06</span><strong class="mono mt-1 block text-2xl">60%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-orange-500 p-5 text-center text-white hover:brightness-95"><span class="mono block text-xs font-bold">B2-06</span><strong class="mono mt-1 block text-2xl">70%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-rose-800 p-5 text-center text-white hover:brightness-95"><span class="mono block text-xs font-bold">C3-06</span><strong class="mono mt-1 block text-2xl">96%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-orange-500 p-5 text-center text-white hover:brightness-95"><span class="mono block text-xs font-bold">D4-06</span><strong class="mono mt-1 block text-2xl">78%</strong></a>

              <div class="flex items-center justify-center border-b border-r border-zinc-200 bg-zinc-50 text-xs font-bold">Nível 05</div>
              <a href="posicao.html" class="border-b border-r border-white bg-emerald-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">A1-05</span><strong class="mono mt-1 block text-2xl">15%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-rose-600 p-5 text-center text-white"><span class="mono block text-xs font-bold">B2-05</span><strong class="mono mt-1 block text-2xl">88%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-green-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">C3-05</span><strong class="mono mt-1 block text-2xl">30%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-amber-400 p-5 text-center text-white"><span class="mono block text-xs font-bold">D4-05</span><strong class="mono mt-1 block text-2xl">65%</strong></a>

              <div class="flex items-center justify-center border-b border-r border-zinc-200 bg-zinc-50 text-xs font-bold">Nível 04</div>
              <a href="posicao.html" class="border-b border-r border-white bg-lime-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">A1-04</span><strong class="mono mt-1 block text-2xl">50%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-orange-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">B2-04</span><strong class="mono mt-1 block text-2xl">70%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-rose-600 p-5 text-center text-white"><span class="mono block text-xs font-bold">C3-04</span><strong class="mono mt-1 block text-2xl">88%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-rose-600 p-5 text-center text-white"><span class="mono block text-xs font-bold">D4-04</span><strong class="mono mt-1 block text-2xl">85%</strong></a>

              <div class="flex items-center justify-center border-b border-r border-zinc-200 bg-zinc-50 text-xs font-bold">Nível 03</div>
              <a href="posicao.html" class="border-b border-r border-white bg-amber-400 p-5 text-center text-white"><span class="mono block text-xs font-bold">A1-03</span><strong class="mono mt-1 block text-2xl">65%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-amber-400 p-5 text-center text-white"><span class="mono block text-xs font-bold">B2-03</span><strong class="mono mt-1 block text-2xl">60%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-orange-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">C3-03</span><strong class="mono mt-1 block text-2xl">78%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-green-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">D4-03</span><strong class="mono mt-1 block text-2xl">30%</strong></a>

              <div class="flex items-center justify-center border-b border-r border-zinc-200 bg-zinc-50 text-xs font-bold">Nível 02</div>
              <a href="posicao.html" class="border-b border-r border-white bg-amber-400 p-5 text-center text-white"><span class="mono block text-xs font-bold">A1-02</span><strong class="mono mt-1 block text-2xl">60%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-rose-600 p-5 text-center text-white"><span class="mono block text-xs font-bold">B2-02</span><strong class="mono mt-1 block text-2xl">88%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-rose-600 p-5 text-center text-white"><span class="mono block text-xs font-bold">C3-02</span><strong class="mono mt-1 block text-2xl">85%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-emerald-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">D4-02</span><strong class="mono mt-1 block text-2xl">15%</strong></a>

              <div class="flex items-center justify-center border-b border-r border-zinc-200 bg-zinc-50 text-xs font-bold">Nível 01</div>
              <a href="posicao.html" class="border-b border-r border-white bg-emerald-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">A1-01</span><strong class="mono mt-1 block text-2xl">15%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-emerald-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">B2-01</span><strong class="mono mt-1 block text-2xl">15%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-orange-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">C3-01</span><strong class="mono mt-1 block text-2xl">78%</strong></a>
              <a href="posicao.html" class="border-b border-r border-white bg-orange-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">D4-01</span><strong class="mono mt-1 block text-2xl">78%</strong></a>
            </div>
          </div>
        </div>
      </article>

      <aside class="space-y-6">
        <section class="border border-zinc-200 bg-white p-5 shadow-sm">
          <p class="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Por status</p>
          <div class="mt-5 space-y-5">
            <div><div class="mb-2 flex justify-between text-sm"><strong>Normal</strong><span class="mono text-xs text-zinc-500">14 · 58%</span></div><div class="h-1.5 bg-zinc-100"><div class="h-full w-[58%] bg-emerald-600"></div></div></div>
            <div><div class="mb-2 flex justify-between text-sm"><strong>Atenção</strong><span class="mono text-xs text-zinc-500">9 · 38%</span></div><div class="h-1.5 bg-zinc-100"><div class="h-full w-[38%] bg-amber-400"></div></div></div>
            <div><div class="mb-2 flex justify-between text-sm"><strong>Crítico</strong><span class="mono text-xs text-zinc-500">1 · 4%</span></div><div class="h-1.5 bg-zinc-100"><div class="h-full w-[4%] bg-rose-600"></div></div></div>
          </div>
        </section>

        <section class="border border-zinc-200 bg-white p-5 shadow-sm">
          <p class="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Por corredor</p>
          <div class="mt-5 space-y-5">
            <div><div class="mb-2 flex justify-between text-sm"><strong>Corredor A</strong><span class="mono text-xs text-zinc-500">44% · 6 pos</span></div><div class="h-1.5 bg-zinc-100"><div class="h-full w-[44%] bg-blue-800"></div></div></div>
            <div><div class="mb-2 flex justify-between text-sm"><strong>Corredor B</strong><span class="mono text-xs text-zinc-500">65% · 6 pos</span></div><div class="h-1.5 bg-zinc-100"><div class="h-full w-[65%] bg-blue-800"></div></div></div>
            <div><div class="mb-2 flex justify-between text-sm"><strong>Corredor C</strong><span class="mono text-xs text-zinc-500">76% · 6 pos</span></div><div class="h-1.5 bg-zinc-100"><div class="h-full w-[76%] bg-blue-800"></div></div></div>
            <div><div class="mb-2 flex justify-between text-sm"><strong>Corredor D</strong><span class="mono text-xs text-zinc-500">59% · 6 pos</span></div><div class="h-1.5 bg-zinc-100"><div class="h-full w-[59%] bg-blue-800"></div></div></div>
          </div>
        </section>
      </aside>
    </section>
  </main>

  <footer class="mt-10 border-t border-zinc-200 bg-white">
    <div class="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 px-6 py-6 text-xs text-zinc-500 sm:flex-row lg:px-10">
      <p>WEG Warehouse · Projeto-base demonstrativo</p><p>O mundo pede. A WEG faz.</p>
    </div>
  </footer>
</body>
</html>

  );
}
