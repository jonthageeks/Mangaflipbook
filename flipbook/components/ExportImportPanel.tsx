"use client";
import { useRef } from "react";
import { useFlipbookStore } from "@/hooks/useFlipbookStore";


export function ExportImportPanel() {
const inputRef = useRef<HTMLInputElement | null>(null);
const { exportJSON, importJSON, reset } = useFlipbookStore((s) => ({
exportJSON: s.exportJSON,
importJSON: s.importJSON,
reset: s.reset,
}));


return (
<div className="flex flex-col gap-2">
<h2 className="font-medium">Project</h2>
<button className="btn" onClick={() => download("flipbook.json", exportJSON())}>Export JSON</button>
<input ref={inputRef} type="file" accept="application/json" hidden onChange={async (e) => {
const file = e.currentTarget.files?.[0];
if (!file) return;
const text = await file.text();
importJSON(text);
}} />
<button className="btn" onClick={() => inputRef.current?.click()}>Import JSON</button>
<button className="btn" onClick={() => reset()}>New project</button>
</div>
);
}


function download(filename: string, text: string) {
const el = document.createElement("a");
el.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(text));
el.setAttribute("download", filename);
el.style.display = "none";
document.body.appendChild(el);
el.click();
document.body.removeChild(el);
}