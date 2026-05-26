"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [critiques, setCritiques] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    setUser({ token });
    setLoading(false);
  }, [router]);

  async function analyzeCritique() {
    if (!websiteUrl) return;

    setAnalyzing(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: websiteUrl }),
      });

      const data = await response.json();
      if (response.ok) {
        setCritiques([{ url: websiteUrl, analysis: data.analysis, date: new Date().toLocaleDateString() }, ...critiques]);
        setWebsiteUrl("");
      }
    } catch (error) {
      console.error("Error analyzing:", error);
    } finally {
      setAnalyzing(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    router.push("/");
  }

  if (loading) return <div className="min-h-screen bg-black"></div>;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-black/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-2xl font-bold tracking-tight">
            Nexus Critique
          </Link>
          <button
            onClick={handleLogout}
            className="bg-zinc-900 hover:bg-zinc-800 px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-black mb-4">Dashboard</h1>
          <p className="text-zinc-400">Analyze and track your website critiques</p>
        </div>

        {/* Analyze Section */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">New Analysis</h2>
          <div className="flex gap-3 flex-wrap">
            <input
              type="text"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && analyzeCritique()}
              placeholder="Enter website URL"
              className="flex-1 min-w-[300px] bg-black border border-zinc-700 rounded-2xl px-5 py-4 outline-none focus:border-white text-white"
            />
            <button
              onClick={analyzeCritique}
              disabled={analyzing}
              className="bg-white text-black px-7 py-4 rounded-2xl font-bold hover:scale-105 transition disabled:opacity-50"
            >
              {analyzing ? "Analyzing..." : "Analyze"}
            </button>
          </div>
        </div>

        {/* Critiques List */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Recent Critiques</h2>
          {critiques.length === 0 ? (
            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 text-center">
              <p className="text-zinc-400">No critiques yet. Analyze a website to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {critiques.map((critique, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-white/30 transition"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold">{critique.url}</h3>
                      <p className="text-zinc-400 text-sm">{critique.date}</p>
                    </div>
                  </div>
                  <p className="text-zinc-300 whitespace-pre-wrap leading-relaxed text-sm">
                    {critique.analysis.substring(0, 300)}...
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
