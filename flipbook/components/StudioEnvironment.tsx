"use client";
import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLivingCanvasStore } from "../hooks/useLivingCanvasStore";
import { CommissionForm } from "./CommissionForm";

interface Props {
    onExitStudio: () => void;
    coverImage: string;
}

export function StudioEnvironment({ onExitStudio, coverImage }: Props) {
    const { openCommissionForm, showCommissionForm } = useLivingCanvasStore(
        (s) => ({
            openCommissionForm: s.openCommissionForm,
            showCommissionForm: s.showCommissionForm,
        })
    );

    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouse = useCallback((e: React.MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        setMousePos({ x, y });
    }, []);

    return (
        <motion.div
            className="studio-scene"
            initial={{ opacity: 0, scale: 1.3 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            onMouseMove={handleMouse}
        >
            <div
                className="studio-room"
                style={{
                    transform: `rotateY(${mousePos.x * 3}deg) rotateX(${-mousePos.y * 2}deg)`,
                }}
            >
                {/* Ambient lamp */}
                <div className="studio-lamp">
                    <div className="studio-lamp-cone" />
                </div>

                {/* Shelf */}
                <div className="studio-shelf">
                    {Array.from({ length: 7 }).map((_, i) => (
                        <div key={i} className="studio-shelf-item" />
                    ))}
                </div>

                {/* Desk */}
                <div className="studio-desk">
                    {/* Book on desk (click to return) */}
                    <motion.div
                        className="studio-book"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onExitStudio}
                        title="Return to reading"
                    >
                        <img src={coverImage} alt="Manga Book" />
                    </motion.div>

                    {/* Commission tablet */}
                    <motion.div
                        className="studio-tablet"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={openCommissionForm}
                        title="Open commission form"
                    >
                        <div className="studio-tablet-label">
                            ✍️
                            <br />
                            Commission
                            <br />
                            Tablet
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Back button */}
            <button
                className="canvas-action-btn studio-back-btn"
                onClick={onExitStudio}
            >
                ← Back to Reading
            </button>

            {/* Studio hint */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                style={{
                    position: "fixed",
                    bottom: 30,
                    left: "50%",
                    transform: "translateX(-50%)",
                    fontSize: 13,
                    color: "var(--canvas-text-dim)",
                    textAlign: "center",
                    pointerEvents: "none",
                }}
            >
                Click the <strong>book</strong> to return · Click the <strong>tablet</strong> to commission work
            </motion.div>

            {/* Commission form modal */}
            <CommissionForm />
        </motion.div>
    );
}
