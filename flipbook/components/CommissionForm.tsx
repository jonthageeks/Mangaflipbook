"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLivingCanvasStore } from "../hooks/useLivingCanvasStore";

export function CommissionForm() {
    const { showCommissionForm, closeCommissionForm, capturedEmail } =
        useLivingCanvasStore((s) => ({
            showCommissionForm: s.showCommissionForm,
            closeCommissionForm: s.closeCommissionForm,
            capturedEmail: s.capturedEmail,
        }));

    const [form, setForm] = useState({
        name: "",
        email: capturedEmail || "",
        type: "character-design",
        description: "",
        budget: "500-1000",
    });
    const [submitted, setSubmitted] = useState(false);

    if (!showCommissionForm) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Save to localStorage
        const existing = JSON.parse(localStorage.getItem("commission-leads") || "[]");
        existing.push({ ...form, timestamp: Date.now() });
        localStorage.setItem("commission-leads", JSON.stringify(existing));
        setSubmitted(true);
    };

    const update = (key: string, val: string) =>
        setForm((f) => ({ ...f, [key]: val }));

    return (
        <AnimatePresence>
            <motion.div
                className="glass-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeCommissionForm}
            >
                <motion.div
                    className="glass-modal"
                    style={{ position: "relative", maxWidth: 500 }}
                    initial={{ opacity: 0, y: 60, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 60, scale: 0.9 }}
                    transition={{ type: "spring", damping: 25, stiffness: 280 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className="glass-close" onClick={closeCommissionForm}>×</button>

                    <h2>📋 Commission Request</h2>

                    {submitted ? (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ textAlign: "center", padding: "20px 0" }}
                        >
                            <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
                            <p style={{ fontSize: 18, fontWeight: 600, color: "var(--canvas-accent)" }}>
                                Request Submitted!
                            </p>
                            <p style={{ fontSize: 14, color: "var(--canvas-text-dim)" }}>
                                I'll review your project and get back to you within 48 hours.
                            </p>
                            <button
                                className="glass-submit"
                                style={{ marginTop: 16 }}
                                onClick={closeCommissionForm}
                            >
                                Back to Studio
                            </button>
                        </motion.div>
                    ) : (
                        <>
                            <p>
                                Interested in working together? Fill out the details below and
                                I'll get back to you with a custom quote.
                            </p>
                            <form className="commission-form" onSubmit={handleSubmit}>
                                <label>
                                    Your Name
                                    <input
                                        className="glass-input"
                                        type="text"
                                        placeholder="John Doe"
                                        value={form.name}
                                        onChange={(e) => update("name", e.target.value)}
                                        required
                                    />
                                </label>

                                <label>
                                    Email
                                    <input
                                        className="glass-input"
                                        type="email"
                                        placeholder="your@email.com"
                                        value={form.email}
                                        onChange={(e) => update("email", e.target.value)}
                                        required
                                    />
                                </label>

                                <label>
                                    Commission Type
                                    <select
                                        value={form.type}
                                        onChange={(e) => update("type", e.target.value)}
                                    >
                                        <option value="character-design">Character Design</option>
                                        <option value="storyboarding">Storyboarding</option>
                                        <option value="custom-illustration">Custom Illustration</option>
                                        <option value="concept-art">Concept Art</option>
                                        <option value="manga-chapter">Manga Chapter</option>
                                    </select>
                                </label>

                                <label>
                                    Budget Range
                                    <select
                                        value={form.budget}
                                        onChange={(e) => update("budget", e.target.value)}
                                    >
                                        <option value="under-500">Under $500</option>
                                        <option value="500-1000">$500 – $1,000</option>
                                        <option value="1000-3000">$1,000 – $3,000</option>
                                        <option value="3000-plus">$3,000+</option>
                                    </select>
                                </label>

                                <label>
                                    Project Description
                                    <textarea
                                        placeholder="Tell me about your project..."
                                        value={form.description}
                                        onChange={(e) => update("description", e.target.value)}
                                        required
                                    />
                                </label>

                                <button type="submit" className="glass-submit">
                                    Submit Request →
                                </button>
                            </form>
                        </>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
