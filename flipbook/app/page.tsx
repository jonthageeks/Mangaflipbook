"use client";
import HydratedStore from "../components/HydratedStore";
import { FlipBook } from "../components/FlipBook";
import { Toolbar } from "../components/Toolbar";
import { PropertiesPanel } from "../components/PropertiesPanel";
import { ExportImportPanel } from "../components/ExportImportPanel";
import { useFlipbookStore } from "../hooks/useFlipbookStore";
import { useEffect } from "react";

export default function Page() {
  const ensureFirstPage = useFlipbookStore((s) => s.ensureFirstPage);
  useEffect(() => { ensureFirstPage(); }, [ensureFirstPage]);

  return (
    <HydratedStore>
      <main className="flex h-[100dvh] w-full">
        <aside className="w-80 border-r bg-white p-4 flex flex-col gap-4 overflow-y-auto">
          <h1 className="text-xl font-semibold">Flipbook Editor</h1>
          <ExportImportPanel />
          <PropertiesPanel />
          <a href="/viewer" className="text-sm underline">Open viewer →</a>
        </aside>

        <section className="flex-1 flex flex-col">
          <Toolbar />
          <div className="flex-1 overflow-hidden">
            <FlipBook editable className="h-full" />
          </div>
        </section>
      </main>
    </HydratedStore>
  );
}
