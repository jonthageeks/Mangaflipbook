"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLivingCanvasStore } from "../hooks/useLivingCanvasStore";
import type { LayerTag } from "../lib/types";

const LAYERS: { tag: LayerTag; label: string; icon: string }[] = [
    { tag: "foreground", label: "Foreground", icon: "🎭" },
    { tag: "midground", label: "Midground", icon: "🏯" },
    { tag: "background", label: "Background", icon: "🌄" },
    { tag: "sketch", label: "Rough Sketches", icon: "✏️" },
    { tag: "model", label: "3D Models", icon: "🗿" },
];

export function ArtistVisionPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
    const { activeLayerFilters, toggleLayer, artistVisionUnlocked } = useLivingCanvasStore(
        (s) => ({
            activeLayerFilters: s.activeLayerFilters,
            toggleLayer: s.toggleLayer,
            artistVisionUnlocked: s.artistVisionUnlocked,
        })
    );

    return (
        <AnimatePresence>
            {open && (
                <motion.aside
                    className="av-panel"
                    initial={{ x: 300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 300, opacity: 0 }}
                    transition={{ type: "spring", damping: 28, stiffness: 300 }}
                >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <h3>Artist Vision</h3>
                        <button
                            onClick={onClose}
                            style={{
                                background: "none",
                                border: "none",
                                color: "var(--canvas-text-dim)",
                                fontSize: 18,
                                cursor: "pointer",
                            }}
                        >
                            ×
                        </button>
                    </div>
                    <p style={{ fontSize: 12, color: "var(--canvas-text-dim)", lineHeight: 1.5, margin: 0 }}>
                        Toggle layers to peel back the artwork and explore the creative process.
                    </p>

                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {LAYERS.map((layer) => {
                            const active = activeLayerFilters.includes(layer.tag);
                            const isGated = (layer.tag === "sketch" || layer.tag === "model") && !artistVisionUnlocked;
                            return (
                                <button
                                    key={layer.tag}
                                    className={`av-toggle ${active ? "active" : ""}`}
                                    onClick={() => !isGated && toggleLayer(layer.tag)}
                                    style={isGated ? { opacity: 0.4, cursor: "not-allowed" } : {}}
                                    title={isGated ? "Provide email to unlock" : `Toggle ${layer.label}`}
                                >
                                    <span>
                                        {layer.icon} {layer.label}{" "}
                                        {isGated && <span style={{ fontSize: 10 }}>🔒</span>}
                                    </span>
                                    <span className="av-toggle-dot" />
                                </button>
                            );
                        })}
                    </div>

                    <div
                        style={{
                            marginTop: "auto",
                            padding: 12,
                            borderRadius: 10,
                            background: "rgba(108,92,231,0.08)",
                            border: "1px solid rgba(108,92,231,0.15)",
                            fontSize: 12,
                            color: "var(--canvas-text-dim)",
                            lineHeight: 1.5,
                        }}
                    >
                        💡 <strong>Tip:</strong> Toggle "Rough Sketches" to see the original
                        pencil work behind each panel.
                    </div>
                </motion.aside>
            )}
        </AnimatePresence>
    );
}
