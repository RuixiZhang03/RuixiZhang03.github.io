export {};

declare global {
  interface Window {
    __closeLightbox?: (() => void) | null;
    __theme?: { value: string };
  }
}
