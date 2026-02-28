"use client";
import { useEffect, useRef, useCallback } from "react";
import { useLivingCanvasStore } from "./useLivingCanvasStore";

/**
 * Tracks dwell time for a given element.
 * Call `startTracking()` on mouseenter / focus,
 * and `stopTracking()` on mouseleave / blur.
 */
export function useHeatmap(elementId: string, category: string) {
    const recordDwell = useLivingCanvasStore((s) => s.recordDwell);
    const recordZoom = useLivingCanvasStore((s) => s.recordZoom);
    const startRef = useRef<number | null>(null);
    const rafRef = useRef<number | null>(null);

    const startTracking = useCallback(() => {
        startRef.current = performance.now();
        const tick = () => {
            if (startRef.current !== null) {
                const elapsed = performance.now() - startRef.current;
                if (elapsed > 500) {
                    recordDwell(elementId, elapsed, category);
                    startRef.current = performance.now(); // reset after recording
                }
                rafRef.current = requestAnimationFrame(tick);
            }
        };
        rafRef.current = requestAnimationFrame(tick);
    }, [elementId, category, recordDwell]);

    const stopTracking = useCallback(() => {
        if (startRef.current !== null) {
            const elapsed = performance.now() - startRef.current;
            if (elapsed > 100) {
                recordDwell(elementId, elapsed, category);
            }
            startRef.current = null;
        }
        if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
        }
    }, [elementId, category, recordDwell]);

    const handleZoom = useCallback(() => {
        recordZoom(elementId, category);
    }, [elementId, category, recordZoom]);

    useEffect(() => {
        return () => {
            if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    return { startTracking, stopTracking, handleZoom };
}
