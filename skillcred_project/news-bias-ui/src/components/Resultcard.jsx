function Pill({ bias }) {
  const color =
    bias === "Positive bias" ? "bg-green-100 text-green-700 ring-green-200" :
    bias === "Negative bias" ? "bg-rose-100 text-rose-700 ring-rose-200" :
    "bg-slate-100 text-slate-700 ring-slate-200";
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ${color}`}>
      {bias}
    </span>
  );
}

export default function ResultCard({ data }) {
  const { summary, bias } = data || {};
  return (
    <section className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-5 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-800">Summary</h2>
        {bias && <Pill bias={bias} />}
      </div>
      <p className="leading-7 text-slate-800 whitespace-pre-wrap">{summary}</p>
    </section>
  );
}
