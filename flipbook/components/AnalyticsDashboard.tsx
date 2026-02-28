"use client";
import React from "react";
import { useLivingCanvasStore } from "../hooks/useLivingCanvasStore";

export function AnalyticsDashboard() {
    const { heatmapData, interestProfile, capturedEmail, computeInterestProfile, getRecommendation } =
        useLivingCanvasStore((s) => ({
            heatmapData: s.heatmapData,
            interestProfile: s.interestProfile,
            capturedEmail: s.capturedEmail,
            computeInterestProfile: s.computeInterestProfile,
            getRecommendation: s.getRecommendation,
        }));

    React.useEffect(() => {
        computeInterestProfile();
    }, [heatmapData, computeInterestProfile]);

    const entries = Object.entries(heatmapData);
    const profileEntries = Object.entries(interestProfile).sort((a, b) => b[1] - a[1]);
    const maxMs = profileEntries.length ? profileEntries[0][1] : 1;

    return (
        <div className="analytics-root">
            <h1>📊 Reader Analytics Dashboard</h1>

            {/* Interest Profile */}
            <div className="analytics-card">
                <h2>Interest Profile</h2>
                {profileEntries.length === 0 ? (
                    <p style={{ color: "var(--canvas-text-dim)", fontSize: 14 }}>
                        No engagement data yet. Readers need to spend time on the canvas first.
                    </p>
                ) : (
                    <>
                        {profileEntries.map(([cat, ms]) => (
                            <div key={cat} className="analytics-bar">
                                <span className="analytics-bar-label" style={{ textTransform: "capitalize" }}>
                                    {cat}
                                </span>
                                <div className="analytics-bar-track">
                                    <div
                                        className="analytics-bar-fill"
                                        style={{ width: `${(ms / maxMs) * 100}%` }}
                                    />
                                </div>
                                <span className="analytics-bar-value">{(ms / 1000).toFixed(1)}s</span>
                            </div>
                        ))}
                    </>
                )}
            </div>

            {/* Recommendation */}
            <div className="analytics-card">
                <h2>Auto-Tailored Follow-Up</h2>
                {capturedEmail && (
                    <p style={{ fontSize: 13, color: "var(--canvas-text-dim)", marginBottom: 12 }}>
                        Captured email: <strong style={{ color: "var(--canvas-accent)" }}>{capturedEmail}</strong>
                    </p>
                )}
                <div className="analytics-rec">{getRecommendation()}</div>
            </div>

            {/* Raw element data */}
            <div className="analytics-card">
                <h2>Element Engagement Data</h2>
                {entries.length === 0 ? (
                    <p style={{ color: "var(--canvas-text-dim)", fontSize: 14 }}>No data recorded yet.</p>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table
                            style={{
                                width: "100%",
                                fontSize: 13,
                                borderCollapse: "collapse",
                                color: "var(--canvas-text)",
                            }}
                        >
                            <thead>
                                <tr style={{ borderBottom: "1px solid var(--canvas-border)" }}>
                                    <th style={{ textAlign: "left", padding: "8px 12px", color: "var(--canvas-text-dim)" }}>Element ID</th>
                                    <th style={{ textAlign: "left", padding: "8px 12px", color: "var(--canvas-text-dim)" }}>Category</th>
                                    <th style={{ textAlign: "right", padding: "8px 12px", color: "var(--canvas-text-dim)" }}>Dwell Time</th>
                                    <th style={{ textAlign: "right", padding: "8px 12px", color: "var(--canvas-text-dim)" }}>Zooms</th>
                                </tr>
                            </thead>
                            <tbody>
                                {entries.map(([id, entry]) => (
                                    <tr key={id} style={{ borderBottom: "1px solid var(--canvas-border)" }}>
                                        <td style={{ padding: "8px 12px", fontFamily: "monospace", fontSize: 12 }}>{id}</td>
                                        <td style={{ padding: "8px 12px", textTransform: "capitalize" }}>{entry.category}</td>
                                        <td style={{ padding: "8px 12px", textAlign: "right" }}>{(entry.dwellMs / 1000).toFixed(1)}s</td>
                                        <td style={{ padding: "8px 12px", textAlign: "right" }}>{entry.zoomCount}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
                <a href="/canvas" className="canvas-action-btn" style={{ textDecoration: "none" }}>
                    ← Back to Canvas
                </a>
                <a href="/" className="canvas-action-btn" style={{ textDecoration: "none" }}>
                    Editor
                </a>
            </div>
        </div>
    );
}
