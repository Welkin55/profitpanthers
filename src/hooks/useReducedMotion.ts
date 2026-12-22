"use client";

import { useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void): () => void {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerFalseSnapshot(): boolean {
  return false;
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerFalseSnapshot
  );
}

function subscribeNoop(): () => void {
  return () => {};
}

let cachedWebGLSupport: boolean | null = null;

function getWebGLSnapshot(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;

  const cores = navigator.hardwareConcurrency ?? 4;
  if (cores < 2) {
    cachedWebGLSupport = false;
    return false;
  }

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }

  return cachedWebGLSupport;
}

export function useCanRender3D(): boolean {
  const reducedMotion = useReducedMotion();
  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    getServerFalseSnapshot
  );

  return !reducedMotion && webglSupported;
}
