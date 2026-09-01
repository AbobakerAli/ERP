import React from "react";
import { ZoomIn, ZoomOut } from "lucide-react";

export default function ModelZoomControls({ onZoomIn, onZoomOut }) {
  const buttonClassName =
    "flex h-9 w-9 items-center justify-center rounded-full border border-white/45 bg-white/85 text-slate-900 shadow-lg shadow-slate-950/10 backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500";

  return (
    <div className="absolute bottom-4 right-4 z-10 flex gap-2">
      <button
        type="button"
        className={buttonClassName}
        onClick={onZoomIn}
        aria-label="Zoom in on 3D model"
        title="Zoom in"
      >
        <ZoomIn className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        className={buttonClassName}
        onClick={onZoomOut}
        aria-label="Zoom out from 3D model"
        title="Zoom out"
      >
        <ZoomOut className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
