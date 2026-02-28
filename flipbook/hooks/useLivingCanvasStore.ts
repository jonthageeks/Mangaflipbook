"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { LivingCanvasState, LayerTag, PropAssetType, HeatmapEntry } from "../lib/types";

export const useLivingCanvasStore = create<LivingCanvasState>()(
    persist(
        (set, get) => ({
            artistVisionUnlocked: false,
            capturedEmail: null,
            activeLayerFilters: ["foreground", "midground", "background"] as LayerTag[],
            showEmailGate: false,
            showPropPopup: false,
            activeProp: null,
            studioMode: false,
            showCommissionForm: false,
            parallaxEnabled: true,
            heatmapData: {},
            interestProfile: {},

            unlockArtistVision: (email: string) =>
                set({ artistVisionUnlocked: true, capturedEmail: email, showEmailGate: false }),

            toggleLayer: (tag: LayerTag) =>
                set((s) => {
                    const has = s.activeLayerFilters.includes(tag);
                    return {
                        activeLayerFilters: has
                            ? s.activeLayerFilters.filter((t) => t !== tag)
                            : [...s.activeLayerFilters, tag],
                    };
                }),

            openEmailGate: () => set({ showEmailGate: true }),
            closeEmailGate: () => set({ showEmailGate: false }),

            openPropPopup: (label: string, assetType: PropAssetType) =>
                set({ showPropPopup: true, activeProp: { label, assetType } }),
            closePropPopup: () => set({ showPropPopup: false, activeProp: null }),

            enterStudio: () => set({ studioMode: true }),
            exitStudio: () => set({ studioMode: false }),

            openCommissionForm: () => set({ showCommissionForm: true }),
            closeCommissionForm: () => set({ showCommissionForm: false }),

            recordDwell: (elementId: string, ms: number, category: string) =>
                set((s) => {
                    const prev = s.heatmapData[elementId] || { dwellMs: 0, zoomCount: 0, category };
                    return {
                        heatmapData: {
                            ...s.heatmapData,
                            [elementId]: { ...prev, dwellMs: prev.dwellMs + ms, category },
                        },
                    };
                }),

            recordZoom: (elementId: string, category: string) =>
                set((s) => {
                    const prev = s.heatmapData[elementId] || { dwellMs: 0, zoomCount: 0, category };
                    return {
                        heatmapData: {
                            ...s.heatmapData,
                            [elementId]: { ...prev, zoomCount: prev.zoomCount + 1, category },
                        },
                    };
                }),

            computeInterestProfile: () => {
                const data = get().heatmapData;
                const profile: Record<string, number> = {};
                for (const entry of Object.values(data)) {
                    const cat = entry.category || "uncategorized";
                    profile[cat] = (profile[cat] || 0) + entry.dwellMs;
                }
                set({ interestProfile: profile });
            },

            getRecommendation: () => {
                const profile = get().interestProfile;
                const entries = Object.entries(profile).sort((a, b) => b[1] - a[1]);
                if (!entries.length) return "No engagement data yet.";
                const [topCat, topMs] = entries[0];
                const mins = (topMs / 60000).toFixed(1);
                const recs: Record<string, string> = {
                    architecture: "architectural concept art portfolio",
                    character: "character design portfolio",
                    weapon: "weapon & prop design portfolio",
                    landscape: "environmental & landscape portfolio",
                    creature: "creature design portfolio",
                };
                const rec = recs[topCat] || `${topCat} portfolio`;
                return `Reader spent ${mins}m on ${topCat} → recommended: ${rec}`;
            },
        }),
        {
            name: "living-canvas-store",
            storage: createJSONStorage(() =>
                typeof window !== "undefined" ? localStorage : (undefined as unknown as Storage)
            ),
            partialize: (s) => ({
                artistVisionUnlocked: s.artistVisionUnlocked,
                capturedEmail: s.capturedEmail,
                heatmapData: s.heatmapData,
                interestProfile: s.interestProfile,
            }),
        }
    )
);
