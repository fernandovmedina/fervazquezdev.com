"use client";

// Fake shell session for the 404 page: types out a few cloud / networking / linux
// commands against the requested path, each one failing in its own way.
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

type Line = { kind: "cmd" | "out" | "err" | "dim"; text: string };

const HOST = "fernandovazquez.dev";
const PROMPT = "fer@f-root:~$";

function hashHex(input: string, len = 12) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0").repeat(2).slice(0, len);
}

function cleanPath(raw: string | null) {
  let path = raw || "/";
  try {
    path = decodeURIComponent(path);
  } catch {}
  return path.length > 48 ? `${path.slice(0, 45)}...` : path;
}

function buildSession(path: string): Line[] {
  const slug = path.replace(/^\/+|\/+$/g, "").split("/").pop() || "index";
  const reqId = hashHex(path);
  return [
    { kind: "cmd", text: `curl -sI https://${HOST}${path}` },
    { kind: "err", text: "HTTP/2 404" },
    { kind: "out", text: "content-type: text/html; charset=utf-8" },
    { kind: "out", text: `x-request-id: ${reqId}` },
    { kind: "cmd", text: `ls -la /var/www${path}` },
    { kind: "err", text: `ls: cannot access '/var/www${path}': No such file or directory` },
    { kind: "cmd", text: `traceroute ${HOST}${path}` },
    { kind: "out", text: " 1  gateway (10.0.0.1)          0.412 ms" },
    { kind: "out", text: " 2  edge.f-root (172.16.0.1)    3.118 ms" },
    { kind: "dim", text: " 3  * * *" },
    { kind: "dim", text: " 4  * * *" },
    { kind: "err", text: "traceroute: route to page lost after hop 2" },
    { kind: "cmd", text: `kubectl get page ${slug} -n portfolio` },
    { kind: "err", text: `Error from server (NotFound): pages "${slug}" not found` },
    { kind: "cmd", text: "echo $?" },
    { kind: "out", text: "404" },
  ];
}

const shortcuts = [
  { cmd: "cd ~", href: "/", hint: "home" },
  { cmd: "cd ~/projects", href: "/#projects", hint: "projects" },
  { cmd: "cat contact.txt", href: "/#contact", hint: "contact" },
];

export default function NotFoundTerminal() {
  const path = cleanPath(usePathname());
  const lines = useMemo(() => buildSession(path), [path]);

  // Progress through the session: which line, and how many chars of a command are typed.
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const done = lineIdx >= lines.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLineIdx(lines.length);
    }
  }, [lines.length]);

  useEffect(() => {
    if (done) return;
    const line = lines[lineIdx];
    let delay: number;
    let next: () => void;

    if (line.kind === "cmd" && charIdx < line.text.length) {
      delay = charIdx === 0 ? 450 : 14 + Math.random() * 30;
      next = () => setCharIdx((c) => c + 1);
    } else {
      delay = line.kind === "cmd" ? 180 : 70;
      next = () => {
        setLineIdx((i) => i + 1);
        setCharIdx(0);
      };
    }
    const t = setTimeout(next, delay);
    return () => clearTimeout(t);
  }, [lineIdx, charIdx, done, lines]);

  const shown = lines.slice(0, lineIdx + 1).map((line, i) =>
    i === lineIdx && line.kind === "cmd" ? { ...line, text: line.text.slice(0, charIdx) } : line,
  );

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0d] shadow-[0_0_80px_-20px_rgba(168,85,247,0.35)] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.03]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-gray-500 truncate">fer@f-root: ~ — bash — 404</span>
      </div>

      <div
        className="font-mono text-[12px] md:text-sm leading-relaxed px-4 md:px-5 py-4 min-h-[22rem] overflow-x-auto"
        role="log"
        aria-label="Terminal output describing the 404 error"
      >
        {(done ? lines : shown).map((line, i) => (
          <TermLine key={i} line={line} typing={!done && i === lineIdx} />
        ))}

        {done ? (
          <>
            <p className="text-gray-500 mt-3"># page not found. try one of these:</p>
            <div className="flex flex-col gap-1 mt-1">
              {shortcuts.map((s) => (
                <a
                  key={s.cmd}
                  href={s.href}
                  className="group w-fit whitespace-pre text-gray-300 hover:text-white transition-colors"
                >
                  <span className="text-violet-400">{PROMPT}</span> <span className="group-hover:underline underline-offset-4 decoration-violet-400">{s.cmd}</span>
                  <span className="text-gray-600">{`   # ${s.hint}`}</span>
                </a>
              ))}
            </div>
            <p className="mt-1 whitespace-pre">
              <span className="text-violet-400">{PROMPT}</span> <Caret />
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}

function TermLine({ line, typing }: { line: Line; typing: boolean }) {
  if (line.kind === "cmd") {
    return (
      <p className="whitespace-pre mt-2 first:mt-0">
        <span className="text-violet-400">{PROMPT}</span> <span className="text-gray-100">{line.text}</span>
        {typing && <Caret />}
      </p>
    );
  }
  const color = line.kind === "err" ? "text-red-400" : line.kind === "dim" ? "text-gray-600" : "text-gray-400";
  return <p className={`whitespace-pre ${color}`}>{line.text}</p>;
}

function Caret() {
  return <span className="inline-block w-[0.6em] h-[1.1em] -mb-[0.2em] bg-violet-400 animate-pulse" aria-hidden="true" />;
}
