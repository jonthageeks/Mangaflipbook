"use client";
import { useRef } from "react";
import { useFlipbookStore } from "@/hooks/useFlipbookStore";
import { ChevronLeft, ChevronRight, Plus, Upload, Trash2, ArrowLeftRight, BookOpen, Palette, BarChart3 } from "lucide-react";


export function Toolbar() {
    const fileRef = useRef<HTMLInputElement | null>(null);
    const { addPage, deleteCurrentPage, next, prev, isRTL, toggleRTL, importImagesAsPages, selectedId, removeElement, pages } = useFlipbookStore((s) => ({
        addPage: s.addPage,
        deleteCurrentPage: s.deleteCurrentPage,
        next: s.next,
        prev: s.prev,
        isRTL: s.isRTL,
        toggleRTL: s.toggleRTL,
        importImagesAsPages: s.importImagesAsPages,
        selectedId: s.selectedId,
        removeElement: s.removeElement,
        pages: s.pages,
    }));


    return (
        <div className="bg-white border-b px-3 py-2 flex items-center gap-2">
            <button className="btn" onClick={isRTL ? next : prev} title="Previous (←)"><ChevronLeft className="w-4 h-4" /></button>
            <button className="btn" onClick={isRTL ? prev : next} title="Next (→)"><ChevronRight className="w-4 h-4" /></button>


            <div className="mx-2 h-6 w-px bg-neutral-200" />


            <button className="btn" onClick={() => addPage()} title="Add page"><Plus className="w-4 h-4" /> Page</button>
            <button className="btn" onClick={() => deleteCurrentPage()} title="Delete current page" disabled={pages.length <= 1}><Trash2 className="w-4 h-4" /></button>


            <div className="mx-2 h-6 w-px bg-neutral-200" />


            <input ref={fileRef} type="file" hidden multiple accept="image/*" onChange={(e) => {
                const files = e.currentTarget.files ? Array.from(e.currentTarget.files) : [];
                if (files.length) importImagesAsPages(files);
            }} />
            <button className="btn" onClick={() => fileRef.current?.click()} title="Import images as pages"><Upload className="w-4 h-4" /> Images → Pages</button>


            <div className="mx-2 h-6 w-px bg-neutral-200" />


            <button className="btn" onClick={toggleRTL} title="Toggle reading direction"><ArrowLeftRight className="w-4 h-4" /> {isRTL ? "RTL" : "LTR"}</button>


            <div className="ml-auto flex items-center gap-2">
                {selectedId && (
                    <button className="btn" onClick={() => removeElement(selectedId)} title="Delete selected"><Trash2 className="w-4 h-4" /> Selected</button>
                )}
                <a href="/viewer" className="btn" title="Open viewer"><BookOpen className="w-4 h-4" /> Viewer</a>
                <a href="/canvas" className="btn" title="Living Canvas" style={{ background: '#6c5ce7', color: 'white', borderColor: '#6c5ce7' }}><Palette className="w-4 h-4" /> Living Canvas</a>
                <a href="/analytics" className="btn" title="Analytics"><BarChart3 className="w-4 h-4" /> Analytics</a>
            </div>
        </div>
    );
}