type Listener = (color: string) => void;

let bodyColor = '#0a0a0a';
const listeners = new Set<Listener>();

export const paintStore = {
  get(): string {
    return bodyColor;
  },
  set(color: string) {
    if (color === bodyColor) return;
    bodyColor = color;
    listeners.forEach((listener) => listener(color));
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    listener(bodyColor);
    return () => {
      listeners.delete(listener);
    };
  },
};
