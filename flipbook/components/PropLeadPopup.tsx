"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLivingCanvasStore } from "../hooks/useLivingCanvasStore";

export function PropLeadPopup() {
    const { showPropPopup, closePropPopup, activeProp, capturedEmail, unlockArtistVision } =
        useLivingCanvasStore((s) => ({
            showPropPopup: s.showPropPopup,
            closePropPopup: s.closePropPopup,
            activeProp: s.activeProp,
            capturedEmail: s.capturedEmail,
            unlockArtistVision: s.unlockArtistVision,
        }));

    const [email, setEmail] = useState(capturedEmail || "");
    const [submitted, setSubmitted] = useState(!!capturedEmail);
    const [error, setError] = useState("");

    if (!showPropPopup || !activeProp) return null;

    const assetIcons: Record<string, string> = {
        "3d-model": "🗿",
        wallpaper: "🖼️",
        "brush-pack": "🖌️",
        psd: "📁",
    };

    const assetLabels: Record<string, string> = {
        "3d-model": "3D Model",
        wallpaper: "High-Res Wallpaper",
        "brush-pack": "Brush Pack",
        psd: "PSD File",
    };

    const icon = assetIcons[activeProp.assetType] || "✨";
    const label = assetLabels[activeProp.assetType] || "Asset";

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = email.trim();
        if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            setError("Please enter a valid email.");
            return;
        }
        unlockArtistVision(trimmed);
        setSubmitted(true);
    };

    return (
        <AnimatePresence>
            <motion.div
                className="glass-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closePropPopup}
            >
                <motion.div
                    className="glass-modal"
                    style={{ position: "relative", textAlign: "center" }}
                    initial={{ opacity: 0, scale: 0.8, rotateX: -15 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    exit={{ opacity: 0, scale: 0.8, rotateX: 15 }}
                    transition={{ type: "spring", damping: 22, stiffness: 280 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className="glass-close" onClick={closePropPopup}>×</button>

                    <div style={{ fontSize: 48, marginBottom: 12 }}>{icon}</div>
                    <h2>{activeProp.label}</h2>
                    <p>
                        Want the <strong>{label}</strong> for this{" "}
                        <strong>{activeProp.label}</strong>? Join the{" "}
                        <span style={{ color: "var(--canvas-accent2)" }}>Artist's Inner Circle</span>{" "}
                        to unlock exclusive assets.
                    </p>

                    {submitted || capturedEmail ? (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{
                                padding: "16px",
                                borderRadius: "10px",
                                background: "rgba(108, 92, 231, 0.15)",
                                border: "1px solid rgba(108, 92, 231, 0.3)",
                            }}
                        >
                            <p style={{ color: "var(--canvas-accent2)", fontWeight: 600, fontSize: 16, marginBottom: 4 }}>
                                ✅ You're in the Inner Circle!
                            </p>
                            <p style={{ fontSize: 13, opacity: 0.7, marginBottom: 0 }}>
                                Asset download link will be sent to your email.
                            </p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <input
                                className="glass-input"
                                type="email"
                                placeholder="your@email.com"
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                                autoFocus
                            />
                            {error && (
                                <p style={{ color: "#f87171", fontSize: 13, margin: "-8px 0 12px" }}>{error}</p>
                            )}
                            <button type="submit" className="glass-submit">
                                Join & Unlock {label} →
                            </button>
                        </form>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
