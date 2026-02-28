"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLivingCanvasStore } from "../hooks/useLivingCanvasStore";

export function EmailGateModal() {
    const { showEmailGate, closeEmailGate, unlockArtistVision, capturedEmail } =
        useLivingCanvasStore((s) => ({
            showEmailGate: s.showEmailGate,
            closeEmailGate: s.closeEmailGate,
            unlockArtistVision: s.unlockArtistVision,
            capturedEmail: s.capturedEmail,
        }));

    const [email, setEmail] = useState(capturedEmail || "");
    const [error, setError] = useState("");

    if (!showEmailGate) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = email.trim();
        if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            setError("Please enter a valid email address.");
            return;
        }
        unlockArtistVision(trimmed);
    };

    return (
        <AnimatePresence>
            <motion.div
                className="glass-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeEmailGate}
            >
                <motion.div
                    className="glass-modal"
                    style={{ position: "relative" }}
                    initial={{ opacity: 0, scale: 0.85, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.85, y: 30 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className="glass-close" onClick={closeEmailGate}>×</button>

                    <h2>🎨 Artist Vision Mode</h2>
                    <p>
                        Peel back the finished artwork to explore the raw sketches, 3D models,
                        and construction lines that brought each panel to life. See the art
                        through the artist's eyes.
                    </p>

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
                            Unlock Artist Vision →
                        </button>
                    </form>

                    <p style={{ marginTop: 16, marginBottom: 0, fontSize: 12, opacity: 0.5, textAlign: "center" }}>
                        No spam. Unsubscribe anytime.
                    </p>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
