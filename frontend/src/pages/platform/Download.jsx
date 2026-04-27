import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Download, Package, FileArchive, CheckCircle2, Terminal, Copy } from "lucide-react";
import { ZIP_BASE64, ZIP_SIZE_KB } from "@/data/zipData";

const DownloadPage = () => {
  const [downloaded, setDownloaded] = useState(false);

  const triggerDownload = () => {
    try {
      // Decode base64 to binary
      const binary = atob(ZIP_BASE64);
      const len = binary.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: "application/zip" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "myplatform-frontend.zip";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      setDownloaded(true);
      toast.success("Download started!");
    } catch (e) {
      toast.error("Download failed — please try again.");
    }
  };

  const copyCmd = (cmd) => {
    navigator.clipboard.writeText(cmd);
    toast.success("Copied to clipboard");
  };

  const commands = [
    { label: "Unzip the archive", cmd: "unzip myplatform-frontend.zip" },
    { label: "Install dependencies", cmd: "cd frontend && yarn install" },
    { label: "Start the dev server", cmd: "yarn start" },
  ];

  return (
    <div data-testid="download-page" className="py-14 min-h-[80vh]">
      <div className="mx-auto max-w-3xl px-6">
        <Link to="/" className="text-sm text-neutral-500 hover:text-emerald-700">← Back to home</Link>

        <div className="mt-6 card-soft rounded-3xl p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
          <div className="relative">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-white grid place-items-center shadow-lg shadow-emerald-600/30">
              <FileArchive className="h-8 w-8" />
            </div>
            <Badge className="mt-5 bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-50">
              <Package className="mr-1 h-3 w-3" /> myplatform-frontend.zip
            </Badge>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">Download your source code</h1>
            <p className="mt-3 text-neutral-600 max-w-xl mx-auto">
              The complete React frontend of MyPlatform — all pages, components, mock data and styles. Ready to run locally.
            </p>

            <div className="mt-7 flex items-center justify-center gap-3 text-xs text-neutral-500">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> {ZIP_SIZE_KB} KB</span>
              <span className="h-1 w-1 rounded-full bg-neutral-300" />
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> 103 files</span>
              <span className="h-1 w-1 rounded-full bg-neutral-300" />
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Excludes node_modules</span>
            </div>

            <Button
              data-testid="btn-download-zip"
              size="lg"
              onClick={triggerDownload}
              className="mt-8 rounded-full bg-emerald-600 hover:bg-emerald-700 h-14 px-10 text-base shadow-lg shadow-emerald-600/25 lift"
            >
              <Download className="mr-2 h-5 w-5" />
              {downloaded ? "Download again" : "Download ZIP"}
            </Button>

            {downloaded && (
              <p className="mt-4 text-sm text-emerald-700 font-medium inline-flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> Saved to your downloads folder
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 card-soft rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Terminal className="h-4 w-4 text-emerald-700" />
            <h2 className="font-bold">Quick start after download</h2>
          </div>
          <ol className="space-y-3">
            {commands.map((c, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="h-6 w-6 shrink-0 rounded-full bg-emerald-600 text-white text-xs font-bold grid place-items-center">{i+1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-neutral-500">{c.label}</p>
                  <code className="block mt-1 rounded-lg bg-neutral-900 text-emerald-300 px-4 py-2.5 text-sm font-mono">{c.cmd}</code>
                </div>
                <Button variant="ghost" size="icon" onClick={()=>copyCmd(c.cmd)} data-testid={`copy-cmd-${i}`}><Copy className="h-4 w-4" /></Button>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-xs text-neutral-500">
            Requires Node 18+ and Yarn. Don't have Yarn? Run <code className="bg-neutral-100 px-1.5 py-0.5 rounded text-neutral-700">npm i -g yarn</code> first.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DownloadPage;
