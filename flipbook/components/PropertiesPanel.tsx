"use client";
import { useFlipbookStore } from "@/hooks/useFlipbookStore";
import type { LayerTag, PropAssetType } from "@/lib/types";

const LAYER_OPTIONS: { value: LayerTag; label: string }[] = [
    { value: "foreground", label: "Foreground" },
    { value: "midground", label: "Midground" },
    { value: "background", label: "Background" },
    { value: "sketch", label: "Sketch" },
    { value: "model", label: "3D Model" },
];

const ASSET_OPTIONS: { value: PropAssetType; label: string }[] = [
    { value: "3d-model", label: "3D Model" },
    { value: "wallpaper", label: "Wallpaper" },
    { value: "brush-pack", label: "Brush Pack" },
    { value: "psd", label: "PSD File" },
];

export function PropertiesPanel() {
    const { selected, updateElement, clearSelection } = useFlipbookStore((s) => ({
        selected: s.getSelected(),
        updateElement: s.updateElement,
        clearSelection: s.clearSelection,
    }));

    if (!selected)
        return (
            <div className="text-sm text-neutral-600">
                Select an element to edit its properties. You can also drop images directly onto the page.
            </div>
        );

    const commonFields = (
        <>
            {/* ── Living Canvas Fields ── */}
            <div
                style={{
                    marginTop: 12,
                    paddingTop: 12,
                    borderTop: "1px solid #e5e5e5",
                }}
            >
                <h3 className="font-medium text-xs text-neutral-500 uppercase tracking-wide mb-2">
                    Living Canvas
                </h3>

                <label className="text-sm">
                    Depth (Parallax)
                    <input
                        type="range"
                        className="w-full"
                        min={0}
                        max={1}
                        step={0.05}
                        value={selected.depth ?? 0}
                        onChange={(e) =>
                            updateElement(selected.id, { depth: Number(e.target.value) })
                        }
                    />
                    <span className="text-xs text-neutral-500">{(selected.depth ?? 0).toFixed(2)}</span>
                </label>

                <label className="text-sm">
                    Layer Tag
                    <select
                        className="input"
                        value={selected.layerTag || ""}
                        onChange={(e) =>
                            updateElement(selected.id, {
                                layerTag: (e.target.value || undefined) as LayerTag | undefined,
                            })
                        }
                    >
                        <option value="">None</option>
                        {LAYER_OPTIONS.map((o) => (
                            <option key={o.value} value={o.value}>
                                {o.label}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="text-sm flex items-center gap-2 mt-1">
                    <input
                        type="checkbox"
                        checked={!!selected.isSketchLayer}
                        onChange={(e) =>
                            updateElement(selected.id, { isSketchLayer: e.target.checked })
                        }
                    />
                    Sketch Layer
                </label>

                <label className="text-sm">
                    Category (Heatmap)
                    <input
                        type="text"
                        className="input"
                        placeholder="e.g. architecture, character"
                        value={selected.category || ""}
                        onChange={(e) =>
                            updateElement(selected.id, { category: e.target.value || undefined })
                        }
                    />
                </label>

                <label className="text-sm flex items-center gap-2 mt-2">
                    <input
                        type="checkbox"
                        checked={!!selected.isClickableProp}
                        onChange={(e) =>
                            updateElement(selected.id, { isClickableProp: e.target.checked })
                        }
                    />
                    Clickable Prop
                </label>

                {selected.isClickableProp && (
                    <>
                        <label className="text-sm">
                            Prop Label
                            <input
                                type="text"
                                className="input"
                                placeholder="e.g. Dragon's Blade Katana"
                                value={selected.propLabel || ""}
                                onChange={(e) =>
                                    updateElement(selected.id, { propLabel: e.target.value || undefined })
                                }
                            />
                        </label>

                        <label className="text-sm">
                            Asset Type
                            <select
                                className="input"
                                value={selected.propAssetType || "3d-model"}
                                onChange={(e) =>
                                    updateElement(selected.id, {
                                        propAssetType: e.target.value as PropAssetType,
                                    })
                                }
                            >
                                {ASSET_OPTIONS.map((o) => (
                                    <option key={o.value} value={o.value}>
                                        {o.label}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </>
                )}
            </div>
        </>
    );

    if (selected.type === "text") {
        return (
            <div className="flex flex-col gap-2">
                <h2 className="font-medium">Text Properties</h2>
                <label className="text-sm">
                    Font size
                    <input
                        type="number"
                        className="input"
                        value={selected.fontSize ?? 18}
                        onChange={(e) =>
                            updateElement(selected.id, { fontSize: Number(e.target.value) })
                        }
                    />
                </label>
                <label className="text-sm">
                    Content
                    <textarea
                        className="input h-24"
                        value={selected.text ?? ""}
                        onChange={(e) =>
                            updateElement(selected.id, { text: e.target.value })
                        }
                    />
                </label>
                {commonFields}
                <button className="btn" onClick={clearSelection}>
                    Done
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-2">
            <h2 className="font-medium">Image Properties</h2>
            <label className="text-sm">
                Rotation (deg)
                <input
                    type="number"
                    className="input"
                    value={selected.rotation ?? 0}
                    onChange={(e) =>
                        updateElement(selected.id, { rotation: Number(e.target.value) })
                    }
                />
            </label>
            <label className="text-sm">
                Z‑Index
                <input
                    type="number"
                    className="input"
                    value={selected.z ?? 1}
                    onChange={(e) =>
                        updateElement(selected.id, { z: Number(e.target.value) })
                    }
                />
            </label>
            {commonFields}
            <button className="btn" onClick={clearSelection}>
                Done
            </button>
        </div>
    );
}