import { useState, useMemo } from "react";
import { summarize } from "../services/api.js";

const MODES = [
  { value: "neutral", label: "Neutral summary" },
  { value: "fact-only", label: "Fact-only" },
  { value: "kid", label: "Explain like I’m 10" },
];

export default function InputForm({ onStart, onSuccess, onError }) {
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [mode, setMode] = useState("neutral");

  const disabled = useMemo(() => {
    const hasInput = url.trim().length > 6 || text.trim().length > 40;
    return !hasInput;
  }, [url, text]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    onStart?.();
    try {
      const data = await summarize({ url: url.trim() || null, text: text.trim() || null, mode });
      onSuccess?.(data);
    } catch (err) {
      onError?.(err.message || "Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-4 space-y-4">
      <div>
        <label htmlFor="url" className="block text-sm font-medium text-slate-700">
          Article URL (optional)
        </label>
        <input
          id="url"
          type="url"
          placeholder="https://example.com/news-story"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label htmlFor="text" className="block text-sm font-medium text-slate-700">
          Article text (optional)
        </label>
        <textarea
          id="text"
          rows={6}
          placeholder="Paste article text here…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex items-center gap-2">
          <label htmlFor="mode" className="text-sm font-medium text-slate-700">
            Summary style:
          </label>
          <select
            id="mode"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
          >
            {MODES.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>
        </div>

        <button
          type="submit"
          disabled={disabled}
          className={`inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-white
            ${disabled ? "bg-slate-300 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"}`}
        >
          Summarize & detect bias
        </button>
      </div>
    </form>
  );
}
