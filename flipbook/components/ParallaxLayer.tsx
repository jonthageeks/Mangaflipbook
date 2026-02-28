"use client";
import React from "react";
import type { AnyElement, ImageElement, TextElement } from "../lib/types";

interface Props {
    element: AnyElement;
    mouseX: number;      // normalized -1 to 1
    mouseY: number;      // normalized -1 to 1
    isVisible: boolean;
    isSketchVisible: boolean;
    onClick?: () => void;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
}

// Design canvas is 900 x 1200
const DESIGN_W = 900;
const DESIGN_H = 1200;

export function ParallaxLayer({
    element,
    mouseX,
    mouseY,
    isVisible,
    isSketchVisible,
    onClick,
    onMouseEnter,
    onMouseLeave,
}: Props) {
    const depth = element.depth ?? 0;
    const maxShift = 25; // max pixel offset
    const dx = mouseX * depth * maxShift;
    const dy = mouseY * depth * maxShift;

    const isSketch = element.isSketchLayer || element.layerTag === "sketch";
    const isProp = element.isClickableProp;

    // Sketch layer visibility
    if (isSketch && !isSketchVisible) return null;
    if (!isVisible) return null;

    // Convert to percentage coords relative to the 900x1200 design space
    const leftPct = (element.x / DESIGN_W) * 100;
    const topPct = (element.y / DESIGN_H) * 100;
    const widthPct = (element.width / DESIGN_W) * 100;
    const heightPct = (element.height / DESIGN_H) * 100;

    const style: React.CSSProperties = {
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        transform: `translate3d(${dx}px, ${dy}px, 0px)`,
        zIndex: element.z ?? (element.layerTag === "foreground" ? 3 : element.layerTag === "midground" ? 2 : 1),
    };

    const sketchClass = isSketch ? "sketch-peel-enter" : "";

    const content =
        element.type === "image" ? (
            <img
                src={(element as ImageElement).src}
                alt={element.propLabel || ""}
                draggable={false}
            />
        ) : (
            <div
                style={{
                    fontSize: "clamp(12px, 2vw, 28px)",
                    color: "#fff",
                    textShadow: "0 2px 12px rgba(0,0,0,0.8)",
                    fontWeight: 700,
                    padding: "4px 8px",
                    lineHeight: 1.3,
                    width: "100%",
                    height: "100%",
                }}
            >
                {(element as TextElement).text}
            </div>
        );

    return (
        <div
            className={`parallax-layer ${sketchClass} ${isProp ? "clickable-prop" : ""}`}
            style={style}
            onClick={isProp ? onClick : undefined}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            {content}
            {isProp && element.propLabel && (
                <span className="prop-badge">🔍 {element.propLabel}</span>
            )}
        </div>
    );
}
