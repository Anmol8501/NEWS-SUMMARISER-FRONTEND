import { useState } from "react";
import Header from "./components/Header.jsx";
import InputForm from "./components/Inputform.jsx";
import ResultCard from "./components/Resultcard.jsx";

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-6">
        <InputForm
          onStart={() => { setError(""); setLoading(true); }}
          onSuccess={(data) => { setResult(data); setLoading(false); }}
          onError={(msg) => { setError(msg); setLoading(false); }}
        />

        {loading && (
          <div className="mt-6 text-sm text-slate-600 animate-pulse">
            Analyzing article…
          </div>
        )}
        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">
            {error}
          </div>
        )}
        {result && (
          <div className="mt-6">
            <ResultCard data={result} />
          </div>
        )}
      </main>
    </div>
  );
}
