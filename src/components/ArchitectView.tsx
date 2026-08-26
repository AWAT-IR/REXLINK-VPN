import React, { useState } from "react";
import { Cpu, Send, Sparkles, Copy, Check, MessageSquare, Shield, Terminal, ArrowRight } from "lucide-react";

interface ArchitectViewProps {
  onAskArchitect: (query: string) => Promise<string>;
}

export const ArchitectView: React.FC<ArchitectViewProps> = ({ onAskArchitect }) => {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const suggestedQuestions = [
    "How does WireGuard Go JNI integrate into Android VpnService?",
    "Explain SSL Pinning with OkHttp and Network Security Config.",
    "How does Clean Architecture + MVVM structure VPN state in Kotlin?",
    "What is the best way to handle Room database migration with SQLCipher?"
  ];

  const handleSend = async (textToSend?: string) => {
    const q = textToSend || query;
    if (!q.trim()) return;
    setIsLoading(true);
    try {
      const answer = await onAskArchitect(q);
      setResponse(answer);
    } catch (e) {
      setResponse("AI Systems Architect is unavailable or gateway connection timed out.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!response) return;
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col p-6 lg:p-8 bg-[#0F172A] overflow-y-auto select-none">
      
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Cpu className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-bold text-white">Gemini Systems & Security Architect</h2>
        </div>
        <p className="text-xs text-slate-400">
          Ask architectural questions about Jetpack Compose, VpnService, WireGuard C-bindings, SSL pinning, and Room DB.
        </p>
      </div>

      {/* Suggested prompts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
        {suggestedQuestions.map((sq, idx) => (
          <button
            key={idx}
            onClick={() => {
              setQuery(sq);
              handleSend(sq);
            }}
            className="p-3 bg-slate-800/40 hover:bg-slate-800 border border-slate-700/70 hover:border-cyan-500/40 rounded-xl text-left text-xs text-slate-300 hover:text-white transition flex items-center justify-between group"
          >
            <span className="truncate pr-2">{sq}</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 shrink-0" />
          </button>
        ))}
      </div>

      {/* Query Input */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Ask any Android Kotlin, Clean Architecture, or VpnService question..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter" && !isLoading) handleSend();
          }}
          className="flex-1 px-4 py-3 bg-slate-800/80 border border-slate-700 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
        />
        <button
          onClick={() => handleSend()}
          disabled={isLoading || !query.trim()}
          className="px-5 py-3 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 rounded-2xl text-xs font-bold transition flex items-center gap-2"
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          <span>{isLoading ? "Consulting..." : "Ask Architect"}</span>
        </button>
      </div>

      {/* Response Display Box */}
      <div className="flex-1 bg-slate-950/90 border border-slate-800 rounded-3xl p-6 flex flex-col min-h-[260px]">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">
              Architect Intelligence Output
            </span>
          </div>

          {response && (
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-400 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto font-sans text-xs text-slate-300 leading-relaxed whitespace-pre-line">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full py-12 text-slate-500">
              <Cpu className="w-8 h-8 text-cyan-400 animate-pulse mb-3" />
              <p>Analyzing Android security architecture specifications...</p>
            </div>
          ) : response ? (
            response
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-12 text-slate-600">
              <MessageSquare className="w-8 h-8 mb-2" />
              <p>Select a prompt above or type a custom question to get expert guidance.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
