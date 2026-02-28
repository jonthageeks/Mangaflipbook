"use client";
import { FlipBook } from "@/components/FlipBook";


export default function Viewer() {
return (
<main className="h-[100dvh] w-full grid place-items-center bg-neutral-100">
<FlipBook editable={false} className="w-full h-full" />
</main>
);
}