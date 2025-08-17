export default function Header() {
  return (
    <header className="border-b bg-white/70 backdrop-blur">
      <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight">
          News Summarizer <span className="text-slate-400">/ Bias Detector</span>
        </h1>
      </div>
    </header>
  );
}
