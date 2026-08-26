import React, { useState } from "react";
import { KOTLIN_CODEBASE, KotlinFile } from "../data/kotlinCodebase";
import { Code, Copy, Check, FileCode, Folder, Shield, Database, Terminal, Cpu } from "lucide-react";

export const CodebaseView: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<KotlinFile>(KOTLIN_CODEBASE[0]);
  const [copied, setCopied] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");

  const categories = ["ALL", "Config", "Security & DI", "Data & Db", "Service", "UI Screen"];

  const filteredFiles = KOTLIN_CODEBASE.filter(f => 
    categoryFilter === "ALL" ? true : f.category === categoryFilter
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-[#0F172A] select-none">
      
      {/* File Tree Left Navigation */}
      <div className="w-full lg:w-72 bg-[#111827] border-r border-slate-800 p-5 flex flex-col gap-4 shrink-0 overflow-y-auto">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Code className="w-4 h-4 text-cyan-400" />
            Kotlin Clean Architecture
          </h2>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Production Jetpack Compose + MVVM source
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition ${
                categoryFilter === cat
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                  : "bg-slate-800/80 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* File List */}
        <div className="space-y-1 overflow-y-auto">
          {filteredFiles.map(file => {
            const isSelected = selectedFile.path === file.path;
            return (
              <button
                key={file.path}
                onClick={() => setSelectedFile(file)}
                className={`w-full p-2.5 rounded-xl text-left text-xs transition flex items-center gap-2 ${
                  isSelected
                    ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold"
                    : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                }`}
              >
                <FileCode className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-cyan-400" : "text-slate-500"}`} />
                <div className="truncate">
                  <p className="truncate">{file.name}</p>
                  <p className="text-[9px] text-slate-500 font-mono truncate">{file.path}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Code Viewer Main Area */}
      <div className="flex-1 flex flex-col bg-[#0B0F19] overflow-hidden">
        
        {/* Top Code Header */}
        <div className="h-14 px-6 bg-[#161F30] border-b border-slate-800 flex items-center justify-between shrink-0">
          <div>
            <h3 className="text-xs font-bold text-white font-mono">{selectedFile.name}</h3>
            <p className="text-[10px] text-slate-400">{selectedFile.description}</p>
          </div>

          <button
            onClick={handleCopy}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 border border-slate-700 rounded-xl text-xs flex items-center gap-1.5 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied" : "Copy Source"}</span>
          </button>
        </div>

        {/* Source Code Content */}
        <div className="flex-1 p-6 overflow-auto font-mono text-xs text-slate-300 leading-relaxed bg-[#0B0F19] select-text">
          <pre className="whitespace-pre">
            <code>{selectedFile.content}</code>
          </pre>
        </div>

      </div>

    </div>
  );
};
