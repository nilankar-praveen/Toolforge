"use client";

import { Copy, Download, Play } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { toolEngines, type ToolResult } from "@/lib/tool-engines";
import type { ToolDefinition } from "@/lib/content";

export function ToolRunner({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState(tool.exampleInput);
  const [result, setResult] = useState<ToolResult | null>(null);
  const [isPending, startTransition] = useTransition();
  const engine = useMemo(() => toolEngines[tool.slug], [tool.slug]);

  function runTool() {
    if (!engine) {
      setResult({ output: "", error: "This tool is not available yet." });
      return;
    }
    startTransition(async () => {
      setResult(await engine(input));
    });
  }

  async function copyOutput() {
    if (result?.output) await navigator.clipboard.writeText(result.output);
  }

  function downloadOutput() {
    if (!result?.output) return;
    const blob = new Blob([result.output], { type: result.mimeType ?? "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${tool.slug}.${result.mimeType === "image/svg+xml" ? "svg" : "txt"}`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="mb-3 flex items-center justify-between">
          <label className="font-bold text-slate-950 dark:text-white">{tool.inputLabel}</label>
          <Button type="button" size="sm" variant="ghost" onClick={() => setInput(tool.exampleInput)}>
            Use example
          </Button>
        </div>
        <Textarea value={input} onChange={(event) => setInput(event.target.value)} placeholder={tool.placeholder} className="min-h-80 font-mono" />
        <Button type="button" onClick={runTool} className="mt-4 w-full" disabled={isPending}>
          <Play className="h-4 w-4" /> {isPending ? "Generating..." : "Generate result"}
        </Button>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="mb-3 flex items-center justify-between gap-3">
          <label className="font-bold text-slate-950 dark:text-white">{tool.outputLabel}</label>
          <div className="flex gap-2">
            <Button type="button" size="sm" variant="secondary" onClick={copyOutput} disabled={!result?.output}>
              <Copy className="h-4 w-4" /> Copy
            </Button>
            <Button type="button" size="sm" variant="secondary" onClick={downloadOutput} disabled={!result?.output}>
              <Download className="h-4 w-4" /> Download
            </Button>
          </div>
        </div>
        <div className="min-h-80 overflow-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
          {result?.error ? <p className="text-sm font-semibold text-rose-600">{result.error}</p> : null}
          {result?.mimeType === "image/png" && result.output ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={result.output} alt={`${tool.title} result`} className="mx-auto h-auto max-w-xs rounded-xl bg-white p-3" />
          ) : result?.mimeType === "image/svg+xml" && result.output ? (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl" dangerouslySetInnerHTML={{ __html: result.output }} />
              <pre className="whitespace-pre-wrap text-xs text-slate-600 dark:text-slate-300">{result.output}</pre>
            </div>
          ) : (
            <pre className="whitespace-pre-wrap text-sm leading-6 text-slate-800 dark:text-slate-200">{result?.output || "Your generated result will appear here."}</pre>
          )}
          {result?.secondaryOutput ? <p className="mt-4 text-sm text-slate-500">{result.secondaryOutput}</p> : null}
        </div>
      </div>
    </div>
  );
}
