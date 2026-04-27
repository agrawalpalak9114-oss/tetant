import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Copy, Search, FileCode2, Folder, FolderOpen, Download, Terminal } from "lucide-react";
import { SOURCE_FILES } from "@/data/sourceFiles";

// ---------- Build a tree from flat paths ----------
const buildTree = (paths) => {
  const root = { name: "frontend", type: "folder", children: {} };
  paths.forEach(p => {
    const parts = p.split("/");
    let node = root;
    parts.forEach((part, i) => {
      if (i === parts.length - 1) {
        node.children[part] = { name: part, type: "file", path: p };
      } else {
        if (!node.children[part]) node.children[part] = { name: part, type: "folder", children: {} };
        node = node.children[part];
      }
    });
  });
  return root;
};

const extColor = (name) => {
  if (name.endsWith(".jsx") || name.endsWith(".tsx")) return "text-emerald-600";
  if (name.endsWith(".js") || name.endsWith(".ts")) return "text-amber-600";
  if (name.endsWith(".css")) return "text-sky-600";
  if (name.endsWith(".json")) return "text-violet-600";
  if (name.endsWith(".md")) return "text-neutral-600";
  return "text-neutral-500";
};

const TreeNode = ({ node, depth = 0, active, onSelect, expanded, toggle, filter }) => {
  if (node.type === "file") {
    if (filter && !node.path.toLowerCase().includes(filter.toLowerCase())) return null;
    const isActive = active === node.path;
    return (
      <button
        data-testid={`file-${node.path.replace(/[^a-z0-9]/gi,"-")}`}
        onClick={() => onSelect(node.path)}
        className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition ${isActive ? "bg-emerald-100 text-emerald-800 font-semibold" : "hover:bg-neutral-100 text-neutral-700"}`}
        style={{ paddingLeft: 8 + depth * 14 }}
      >
        <FileCode2 className={`h-3.5 w-3.5 shrink-0 ${extColor(node.name)}`} />
        <span className="truncate">{node.name}</span>
      </button>
    );
  }
  const childrenArr = Object.values(node.children || {}).sort((a,b) => {
    if (a.type !== b.type) return a.type === "folder" ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
  // If filtering, auto-expand folders that contain matches
  const hasMatch = !filter || childrenArr.some(function check(c) {
    if (c.type === "file") return c.path.toLowerCase().includes(filter.toLowerCase());
    return Object.values(c.children || {}).some(check);
  });
  if (filter && !hasMatch) return null;
  const isExpanded = filter ? true : (expanded[node.name + depth] ?? (depth < 2));
  return (
    <div>
      {depth >= 0 && (
        <button
          onClick={() => toggle(node.name + depth)}
          className="w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm text-neutral-600 hover:bg-neutral-100 font-medium"
          style={{ paddingLeft: 8 + depth * 14 }}
        >
          {isExpanded ? <FolderOpen className="h-3.5 w-3.5 text-amber-500 shrink-0" /> : <Folder className="h-3.5 w-3.5 text-amber-500 shrink-0" />}
          <span className="truncate">{node.name}</span>
        </button>
      )}
      {isExpanded && (
        <div>
          {childrenArr.map(child => (
            <TreeNode key={child.name} node={child} depth={depth+1} active={active} onSelect={onSelect} expanded={expanded} toggle={toggle} filter={filter} />
          ))}
        </div>
      )}
    </div>
  );
};

const Code = () => {
  const paths = useMemo(() => Object.keys(SOURCE_FILES), []);
  const tree = useMemo(() => buildTree(paths), [paths]);
  const [active, setActive] = useState("src/App.js");
  const [filter, setFilter] = useState("");
  const [expanded, setExpanded] = useState({});
  const toggle = (k) => setExpanded(e => ({ ...e, [k]: !(e[k] ?? true) }));

  const content = SOURCE_FILES[active] || "";
  const lines = content.split("\n");

  const copyFile = () => {
    navigator.clipboard.writeText(content);
    toast.success(`Copied ${active}`);
  };

  const copyAll = () => {
    const all = Object.entries(SOURCE_FILES).map(([p, c]) => `\n\n// ============================================================\n// FILE: ${p}\n// ============================================================\n\n${c}`).join("\n");
    navigator.clipboard.writeText(all);
    toast.success(`Copied all ${paths.length} files to clipboard`);
  };

  return (
    <div data-testid="code-page" className="min-h-screen bg-neutral-50">
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-[1400px] px-6 py-5 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <Link to="/" className="text-xs text-neutral-500 hover:text-emerald-700">← Back to home</Link>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight flex items-center gap-2">
              <Terminal className="h-5 w-5 text-emerald-700" /> Source Code Browser
            </h1>
            <p className="text-xs text-neutral-500">{paths.length} files · browse, read and copy any file</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={copyAll} data-testid="btn-copy-all" className="rounded-full">
              <Copy className="mr-1.5 h-3.5 w-3.5" /> Copy all files
            </Button>
            <Button asChild size="sm" className="rounded-full bg-emerald-600 hover:bg-emerald-700" data-testid="btn-goto-download">
              <Link to="/download"><Download className="mr-1.5 h-3.5 w-3.5" /> Download ZIP</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 py-6 grid grid-cols-12 gap-5">
        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-4 lg:col-span-3 card-soft rounded-2xl overflow-hidden flex flex-col h-[calc(100vh-180px)] min-h-[480px]">
          <div className="p-3 border-b border-neutral-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400" />
              <Input data-testid="file-filter" value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Filter files…" className="pl-9 h-9 text-sm" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <TreeNode node={tree} depth={-1} active={active} onSelect={setActive} expanded={expanded} toggle={toggle} filter={filter} />
          </div>
        </aside>

        {/* Viewer */}
        <section className="col-span-12 md:col-span-8 lg:col-span-9 card-soft rounded-2xl overflow-hidden flex flex-col h-[calc(100vh-180px)] min-h-[480px]">
          <div className="px-5 py-3 border-b border-neutral-100 bg-neutral-50 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <FileCode2 className={`h-4 w-4 ${extColor(active)} shrink-0`} />
              <span className="font-mono text-sm font-semibold truncate">{active}</span>
              <Badge variant="secondary" className="shrink-0">{lines.length} lines</Badge>
              <Badge variant="secondary" className="shrink-0">{(content.length/1024).toFixed(1)} KB</Badge>
            </div>
            <Button variant="outline" size="sm" onClick={copyFile} data-testid="btn-copy-file" className="rounded-full shrink-0">
              <Copy className="mr-1.5 h-3.5 w-3.5" /> Copy
            </Button>
          </div>
          <div className="flex-1 overflow-auto bg-neutral-950">
            <pre className="text-[13px] leading-[1.55] font-mono text-neutral-100 flex">
              <code className="select-none pr-4 pl-5 py-5 text-neutral-600 text-right border-r border-neutral-800 whitespace-pre">
                {lines.map((_, i) => String(i+1)).join("\n")}
              </code>
              <code className="px-5 py-5 whitespace-pre flex-1">{content}</code>
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Code;
