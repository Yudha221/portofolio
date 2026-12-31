import { listTools } from "../data";

export default function TechnicalStack() {
  return (
    <section className="mt-20 py-10" aria-labelledby="technical-stack">
      <h2 id="technical-stack" className="mb-10 text-center text-4xl font-bold">
        Technical Stack
      </h2>
      <div className="overflow-hidden motion-reduce:overflow-x-auto">
        <div className="flex motion-safe:animate-[marquee_30s_linear_infinite]">
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-hidden={duplicate}
              className="grid w-[600%] shrink-0 grid-flow-col auto-cols-fr gap-4 pr-4 sm:w-[450%] lg:w-[300%] motion-reduce:aria-hidden:hidden"
            >
              {listTools.map(({ id, gambar, nama, ket }) => (
                <li
                  key={id}
                  className="flex items-center gap-4 rounded-2xl border border-zinc-700/50 bg-zinc-800/40 p-4"
                >
                  <img src={gambar} alt="" className="size-10 object-contain" />
                  <div>
                    <h3 className="font-semibold">{nama}</h3>
                    <p className="text-sm text-zinc-400">{ket}</p>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
