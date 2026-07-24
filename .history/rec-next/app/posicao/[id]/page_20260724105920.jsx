import Link from "next/link";

export default async function DetalhePosicao({ params }) {
    const { id } = await params;

    const response = await fetch(`https://api-warehouse-k0ex.onrender.com/api/posicoes/${id}`);

    const posicao = await response.json();

    let dataFormatada = posicao.ultima_movimentacao;

    dataFormatada = new Date(dataFormatada).toLocaleString("pt-BR", {
      style: "currency",
      currency: "pt-BR"
    });

    return (
        <main className="mx-auto max-w-6xl px-6 py-10">
          <Link href="/" className="text-sm font-semibold text-blue-800 hover:underline">← Voltar ao painel</Link>
          <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
            <article className="border border-zinc-200 bg-white shadow-sm">
              <header className="border-b border-zinc-200 p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Detalhes da posição</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                  <div><h1 className="mono text-4xl font-bold text-blue-800">{posicao.posicao_codigo}</h1><p className="mt-2 text-sm text-zinc-500">{posicao.corredor} · {posicao.prateleira}</p></div>
                  <p class="mt-2 text-sm leading-6 text-zinc-600">Esta página contém dados genéricos apenas para representar a estrutura visual esperada. Na aplicação em Next.js, o conteúdo deverá ser carregado dinamicamente conforme o identificador presente na rota.</p>
                  {posicao.status_seguranca === "Normal" ? (
                    <span className="rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white">{posicao.status_seguranca}</span>
                  ): (posicao.status_seguranca === "Atenção") ? (
                    <span className="rounded-full bg-amber-400 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-800">{posicao.status_seguranca}</span>
                  ): <span className="rounded-full bg-rose-600 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white">{posicao.status_seguranca}</span>}
                  
                </div>
              </header>
              <div className="p-6">
                <h2 className="text-xl font-bold">{posicao.material_armazenado}</h2>
                <dl className="mt-8 grid gap-px overflow-hidden border border-zinc-200 bg-zinc-200 sm:grid-cols-2">
                  <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Corredor</dt><dd className="mt-2 font-semibold">{posicao.corredor}</dd></div>
                  <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Prateleira</dt><dd className="mt-2 font-semibold">{posicao.prateleira}</dd></div>
                  <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Peso atual</dt><dd className="mono mt-2 text-xl font-bold">{posicao.peso_atual_kg} kg</dd></div>
                  <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Capacidade máxima</dt><dd className="mono mt-2 text-xl font-bold">{posicao.capacidade_maxima_kg} kg</dd></div>
                  <div className="bg-white p-5 sm:col-span-2"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Última movimentação</dt><dd className="mono mt-2 font-semibold">{dataFormatada}</dd></div>
                </dl>
              </div>
            </article>

            <aside className="space-y-6">
              <section className="border border-zinc-200 bg-white p-6 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Ocupação</p>

                {posicao.percentual_ocupacao <= 20 ? (
                  <p className="mono mt-5 text-6xl font-semibold text-emerald-500">{posicao.percentual_ocupacao}<span className="text-2xl text-zinc-500">%</span></p>

                ): (posicao.percentual_ocupacao <= 40) ? (
                  <p className="mono mt-5 text-6xl font-semibold text-green-500">{posicao.percentual_ocupacao}<span className="text-2xl text-zinc-500">%</span></p>

                ): (posicao.percentual_ocupacao <= 55) ? (
                  <p className="mono mt-5 text-6xl font-semibold text-lime-500">{posicao.percentual_ocupacao}<span className="text-2xl text-zinc-500">%</span></p>

                ): (posicao.percentual_ocupacao <= 65) ? (
                  <p className="mono mt-5 text-6xl font-semibold text-amber-400">{posicao.percentual_ocupacao}<span className="text-2xl text-zinc-500">%</span></p>

                ): (posicao.percentual_ocupacao <= 80) ? (
                  <p className="mono mt-5 text-6xl font-semibold text-orange-500">{posicao.percentual_ocupacao}<span className="text-2xl text-zinc-500">%</span></p>

                ): (posicao.percentual_ocupacao <= 90) ? (
                  <p className="mono mt-5 text-6xl font-semibold text-rose-600">{posicao.percentual_ocupacao}<span className="text-2xl text-zinc-500">%</span></p>
                ): <p className="mono mt-5 text-6xl font-semibold text-rose-800">{posicao.percentual_ocupacao}<span className="text-2xl text-zinc-500">%</span></p> }

              
                <p className="mt-4 text-sm leading-6 text-zinc-600">A posição utiliza {posicao.peso_atual_kg} kg de uma capacidade total de {posicao.capacidade_maxima_kg} kg.</p>
              </section>
            </aside>
          </section>
        </main>
    );
}