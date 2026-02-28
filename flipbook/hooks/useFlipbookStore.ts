"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { FlipbookState, Page, ImageElement, TextElement } from "../lib/types";
import { uid } from "../lib/utils";

export const useFlipbookStore = create<FlipbookState>()(
  persist(
    (set, get) => ({
      // --- state ---
      pages: [],
      current: 0,
      selectedId: undefined,
      isRTL: false,
      _hasHydrated: false,                 // NEW

      // --- helpers ---
      setHasHydrated: (v: boolean) => set({ _hasHydrated: v }),   // NEW

      ensureFirstPage: () =>
        set((s) => (s.pages.length === 0 ? { pages: [{ id: uid(), elements: [] }] } : s)),

      setCurrent: (i) =>
        set({ current: Math.max(0, Math.min(i, get().pages.length - 1)) }),
      next: () => set((s) => ({ current: Math.min(s.current + 1, s.pages.length - 1) })),
      prev: () => set((s) => ({ current: Math.max(s.current - 1, 0) })),
      toggleRTL: () => set((s) => ({ isRTL: !s.isRTL })),

      addPage: (afterIndex) =>
        set((s) => {
          const idx = afterIndex ?? s.current;
          const newPages = [...s.pages];
          newPages.splice(idx + 1, 0, { id: uid(), elements: [] });
          return { pages: newPages, current: idx + 1 };
        }),

      deleteCurrentPage: () =>
        set((s) => {
          if (s.pages.length <= 1) return s;
          const newPages = s.pages.slice();
          newPages.splice(s.current, 1);
          const newCurrent = Math.max(0, Math.min(s.current, newPages.length - 1));
          return { pages: newPages, current: newCurrent, selectedId: undefined };
        }),

      selectElement: (id) => set({ selectedId: id }),
      clearSelection: () => set({ selectedId: undefined }),
      getSelected: () => {
        const id = get().selectedId;
        if (!id) return undefined;
        for (const p of get().pages) {
          const found = p.elements.find((e) => e.id === id);
          if (found) return found as any;
        }
        return undefined;
      },

      addTextBox: (pageId) =>
        set((s) => ({
          pages: s.pages.map((p) =>
            p.id === pageId
              ? {
                  ...p,
                  elements: [
                    ...p.elements,
                    { id: uid(), type: "text", x: 40, y: 40, width: 220, height: 80, text: "New text", fontSize: 20 } as TextElement,
                  ],
                }
              : p
          ),
        })),

      addImageFromFile: async (pageId, fileOrUrl, at) => {
        const src = typeof fileOrUrl === "string" ? fileOrUrl : URL.createObjectURL(fileOrUrl);
        const el: ImageElement = { id: uid(), type: "image", src, x: at?.x ?? 60, y: at?.y ?? 60, width: 300, height: 300 };
        set((s) => ({ pages: s.pages.map((p) => (p.id === pageId ? { ...p, elements: [...p.elements, el] } : p)) }));
      },

      updateElement: (id, patch) =>
        set((s) => ({
          pages: s.pages.map((p) => ({
            ...p,
            elements: p.elements.map((e) => (e.id === id ? { ...e, ...(patch as any) } : e)),
          })),
        })),

      removeElement: (id) =>
        set((s) => ({
          pages: s.pages.map((p) => ({ ...p, elements: p.elements.filter((e) => e.id !== id) })),
          selectedId: s.selectedId === id ? undefined : s.selectedId,
        })),

      importImagesAsPages: async (files) => {
        const newPages: Page[] = [];
        for (const f of files) {
          const url = URL.createObjectURL(f);
          newPages.push({
            id: uid(),
            elements: [{ id: uid(), type: "image", src: url, x: 0, y: 0, width: 800, height: 1000 } as any],
          });
        }
        set((s) => ({ pages: s.pages.length ? [...s.pages, ...newPages] : newPages, current: s.pages.length ? s.pages.length : 0 }));
      },

      exportJSON: () => JSON.stringify({ pages: get().pages, isRTL: get().isRTL }, null, 2),
      importJSON: (json) => {
        const data = JSON.parse(json);
        set({ pages: data.pages ?? [], current: 0, isRTL: !!data.isRTL, selectedId: undefined });
      },
      reset: () => set({ pages: [{ id: uid(), elements: [] }], current: 0, selectedId: undefined, isRTL: false }),
    }),
    {
      name: "flipbook-store",
      // avoid SSR touching storage & rehydrating during render
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : (undefined as unknown as Storage)
      ),
      skipHydration: true,
      onRehydrateStorage: () => (state, error) => {
        if (!error) state?.setHasHydrated(true);
      },
    }
  )
);
