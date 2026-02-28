"use client";
import React, { useEffect, useState } from "react";
import { useFlipbookStore } from "../hooks/useFlipbookStore";

/**
 * Waits for the Zustand persisted store to finish client-side hydration
 * before rendering children. Works whether or not skipHydration is enabled.
 */
export default function HydratedStore({
  children,
  fallback = (
    <main className="grid place-items-center h-[100dvh] text-sm text-neutral-600">
      Loading project…
    </main>
  ),
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const store: any = useFlipbookStore as any;
    const persist = store?.persist;

    // If there's no persist middleware, we're already ready.
    if (!persist) {
      setReady(true);
      return;
    }

    // If it already hydrated, show UI immediately.
    if (persist.hasHydrated?.()) {
      setReady(true);
      return;
    }

    // Otherwise, wait for hydration to finish.
    const unsubFinish = persist.onFinishHydration?.(() => setReady(true));
    persist.rehydrate?.();

    return () => {
      unsubFinish?.();
    };
  }, []);

  if (!ready) return <>{fallback}</>;
  return <>{children}</>;
}
