"use client";
import React, { useCallback, useRef } from "react";
import { Rnd } from "react-rnd";
import { useFlipbookStore } from "../hooks/useFlipbookStore";
import type { ElementBase, ImageElement, TextElement } from "../lib/types";
import { cn } from "../lib/utils";

export function PageCanvas({ pageId, editable }: { pageId?: string; editable: boolean }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { page, selectedId, updateElement, removeElement, addTextBox, addImageFromFile, selectElement } =
    useFlipbookStore((s) => ({
      page: s.pages.find((p) => p.id === pageId),
      selectedId: s.selectedId,
      updateElement: s.updateElement,
      removeElement: s.removeElement,
      addTextBox: s.addTextBox,
      addImageFromFile: s.addImageFromFile,
      selectElement: s.selectElement,
    }));

  const onDrop = useCallback(
    async (e: React.DragEvent) => {
      if (!editable) return;
      e.preventDefault();
      const files = Array.from(e.dataTransfer.files || []);
      if (files.length) {
        for (const f of files) {
          await addImageFromFile(pageId!, f, { x: 40, y: 40 });
        }
        return;
      }
      const data = e.dataTransfer.getData("text/plain");
      if (data && data.startsWith("http")) {
        await addImageFromFile(pageId!, data, { x: 40, y: 40 });
      }
    },
    [editable, pageId, addImageFromFile]
  );

  const onDragOver = useCallback(
    (e: React.DragEvent) => {
      if (!editable) return;
      e.preventDefault();
    },
    [editable]
  );

  if (!page) return <div className="w-full h-full grid place-items-center">No page</div>;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative bg-white shadow-xl rounded-xl border aspect-[3/4] w-[min(70vh,90vw)] max-w-[900px] overflow-hidden",
        editable && "outline-dashed outline-1 outline-neutral-300"
      )}
      onDrop={onDrop}
      onDragOver={onDragOver}
    >
      {page.elements.map((el) => (
        <ElementBox key={el.id} el={el} selected={selectedId === el.id} editable={editable} />
      ))}

      {editable && (
        <button
          onClick={() => addTextBox(page.id)}
          className="absolute bottom-3 left-3 text-xs bg-black text-white px-2 py-1 rounded"
        >
          Add text
        </button>
      )}
    </div>
  );
}

function ElementBox({
  el,
  selected,
  editable,
}: {
  el: ElementBase;
  selected: boolean;
  editable: boolean;
}): JSX.Element {
  const { selectElement, updateElement, removeElement } = useFlipbookStore((s) => ({
    selectElement: s.selectElement,
    updateElement: s.updateElement,
    removeElement: s.removeElement,
  }));

  const size = { width: el.width, height: el.height };
  const position = { x: el.x, y: el.y };

  return (
    <Rnd
      bounds="parent"
      disableDragging={!editable}
      enableResizing={editable}
      size={size}
      position={position}
      onDragStart={() => selectElement(el.id)}
      onResizeStart={() => selectElement(el.id)}
      onDragStop={(_e: any, d: any) => updateElement(el.id, { x: d.x, y: d.y })}
      onResizeStop={(_e: any, _dir: any, ref: HTMLElement, _delta: any, pos: { x: number; y: number }) =>
        updateElement(el.id, {
          width: ref.offsetWidth,
          height: ref.offsetHeight,
          x: pos.x,
          y: pos.y,
        })
      }
      style={{ zIndex: el.z ?? 1, rotate: `${el.rotation ?? 0}deg` }}
      className={cn("absolute", selected && "ring-2 ring-blue-500")}
      onClick={(e: React.MouseEvent) => {
        e.stopPropagation();
        selectElement(el.id);
      }}
    >
      {el.type === "image" ? (
        <img
          src={(el as ImageElement).src}
          alt=""
          className="w-full h-full object-contain select-none"
          draggable={false}
        />
      ) : (
        <div
          contentEditable={editable}
          suppressContentEditableWarning
          onBlur={(e) =>
            updateElement(el.id, {
              text: (e.currentTarget as HTMLDivElement).innerText,
            } as Partial<TextElement>)
          }
          className="w-full h-full p-2 text-black bg-white/70 outline-none"
          style={{ fontSize: (el as TextElement).fontSize || 18 }}
        >
          {(el as TextElement).text || "Double-click to edit"}
        </div>
      )}

      {editable && selected && (
        <button
          className="absolute -top-3 -right-3 bg-black text-white rounded-full w-6 h-6 text-xs grid place-items-center"
          onClick={(e) => {
            e.stopPropagation();
            removeElement(el.id);
          }}
          title="Delete"
        >
          ×
        </button>
      )}
    </Rnd>
  );
}