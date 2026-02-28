"use client";
import React, { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLivingCanvasStore } from "../hooks/useLivingCanvasStore";
import { useHeatmap } from "../hooks/useHeatmap";
import { ParallaxLayer } from "./ParallaxLayer";
import { EmailGateModal } from "./EmailGateModal";
import { PropLeadPopup } from "./PropLeadPopup";
import { ArtistVisionPanel } from "./ArtistVisionPanel";
import { StudioEnvironment } from "./StudioEnvironment";
import { CommissionForm } from "./CommissionForm";
import { DEMO_PAGES } from "../lib/demoData";
import type { AnyElement, Page, LayerTag } from "../lib/types";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* ── Heatmap wrapper for individual elements ── */
function TrackedElement({
    element,
    mouseX,
    mouseY,
    isVisible,
    isSketchVisible,
}: {
    element: AnyElement;
    mouseX: number;
    mouseY: number;
    isVisible: boolean;
    isSketchVisible: boolean;
}) {
    const { startTracking, stopTracking, handleZoom } = useHeatmap(
        element.id,
        element.category || "uncategorized"
    );
    const openPropPopup = useLivingCanvasStore((s) => s.openPropPopup);

    const handleClick = useCallback(() => {
        if (element.isClickableProp && element.propLabel && element.propAssetType) {
            openPropPopup(element.propLabel, element.propAssetType);
        }
    }, [element, openPropPopup]);

    return (
        <ParallaxLayer
            element={element}
            mouseX={mouseX}
            mouseY={mouseY}
            isVisible={isVisible}
            isSketchVisible={isSketchVisible}
            onClick={handleClick}
            onMouseEnter={startTracking}
            onMouseLeave={stopTracking}
        />
    );
}

/* ── Main reader ── */
export function LivingCanvasReader() {
    const [pages] = useState<Page[]>(DEMO_PAGES);
    const [current, setCurrent] = useState(0);
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    const [avPanelOpen, setAvPanelOpen] = useState(false);

    const {
        studioMode,
        enterStudio,
        exitStudio,
        activeLayerFilters,
        artistVisionUnlocked,
        openEmailGate,
    } = useLivingCanvasStore((s) => ({
        studioMode: s.studioMode,
        enterStudio: s.enterStudio,
        exitStudio: s.exitStudio,
        activeLayerFilters: s.activeLayerFilters,
        artistVisionUnlocked: s.artistVisionUnlocked,
        openEmailGate: s.openEmailGate,
    }));

    const page = pages[current];



    // Mouse tracking
    const handleMouse = useCallback((e: React.MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        setMouseX(x);
        setMouseY(y);
    }, []);

    // Touch tracking
    const touchStart = useRef<{ x: number; y: number } | null>(null);
    const handleTouchStart = useCallback((e: React.TouchEvent) => {
        const t = e.touches[0];
        touchStart.current = { x: t.clientX, y: t.clientY };
    }, []);

    const handleTouchEnd = useCallback(
        (e: React.TouchEvent) => {
            if (!touchStart.current) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - touchStart.current.x;
            if (Math.abs(dx) > 60) {
                if (dx < 0 && current < pages.length - 1) setCurrent((c) => c + 1);
                if (dx > 0 && current > 0) setCurrent((c) => c - 1);
            }
            touchStart.current = null;
        },
        [current, pages.length]
    );

    // Keyboard
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight" || e.key === " ") {
                e.preventDefault();
                setCurrent((c) => Math.min(c + 1, pages.length - 1));
            }
            if (e.key === "ArrowLeft") {
                e.preventDefault();
                setCurrent((c) => Math.max(c - 1, 0));
            }
            if (e.key === "Escape") {
                setAvPanelOpen(false);
            }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [pages.length]);

    const prev = () => setCurrent((c) => Math.max(c - 1, 0));
    const next = () => setCurrent((c) => Math.min(c + 1, pages.length - 1));

    const isLayerVisible = (tag?: LayerTag) => {
        if (!tag) return true;
        return activeLayerFilters.includes(tag);
    };

    const isSketchShowing = activeLayerFilters.includes("sketch");

    // Studio mode
    if (studioMode) {
        return (
            <AnimatePresence mode="wait">
                <StudioEnvironment
                    onExitStudio={exitStudio}
                    coverImage="/demo/samurai.png"
                />
            </AnimatePresence>
        );
    }

    return (
        <div
            className="canvas-root"
            onMouseMove={handleMouse}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            {/* Ambient Particles */}
            <div className="canvas-particles">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="canvas-particle" />
                ))}
            </div>

            {/* HUD */}
            <div className="canvas-hud">
                <span className="canvas-hud-title">Living Canvas</span>
                <span className="canvas-hud-page">
                    {current + 1} / {pages.length}
                </span>
            </div>

            {/* Nav buttons */}
            <button
                className="canvas-nav-btn left"
                onClick={prev}
                disabled={current === 0}
                aria-label="Previous page"
            >
                <ChevronLeft size={20} />
            </button>
            <button
                className="canvas-nav-btn right"
                onClick={next}
                disabled={current === pages.length - 1}
                aria-label="Next page"
            >
                <ChevronRight size={20} />
            </button>

            {/* Page */}
            <div className="canvas-page-wrapper">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={page.id}
                        initial={{ rotateY: 90, opacity: 0, scale: 0.95 }}
                        animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                        exit={{ rotateY: -90, opacity: 0, scale: 0.95 }}
                        transition={{ type: "tween", duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                        className="canvas-page"
                    >
                        {page.elements.map((el) => (
                            <TrackedElement
                                key={el.id}
                                element={el}
                                mouseX={mouseX}
                                mouseY={mouseY}
                                isVisible={isLayerVisible(el.layerTag)}
                                isSketchVisible={isSketchShowing}
                            />
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Bottom bar */}
            <div className="canvas-bottom-bar">
                <button
                    className={`canvas-action-btn ${artistVisionUnlocked ? "active" : ""}`}
                    onClick={() => {
                        if (!artistVisionUnlocked) {
                            openEmailGate();
                        } else {
                            setAvPanelOpen((v) => !v);
                        }
                    }}
                >
                    🎨 Artist Vision
                </button>
                <button className="canvas-action-btn" onClick={enterStudio}>
                    🏠 Artist Studio
                </button>
                <a href="/analytics" className="canvas-action-btn" style={{ textDecoration: "none" }}>
                    📊 Analytics
                </a>
                <a href="/" className="canvas-action-btn" style={{ textDecoration: "none" }}>
                    ✏️ Editor
                </a>
            </div>

            {/* Artist Vision Panel */}
            <ArtistVisionPanel open={avPanelOpen} onClose={() => setAvPanelOpen(false)} />

            {/* Modals */}
            <EmailGateModal />
            <PropLeadPopup />
        </div>
    );
}
