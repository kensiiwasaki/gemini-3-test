export interface ShaderConfig {
  speed: number;
  distortion: number;
  zoom: number;
  colorA: string;
  colorB: string;
  brightness: number;
  contrast: number;
}

// Helper to convert hex string to normalized RGB array for GLSL
export const hexToRgb = (hex: string): [number, number, number] => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return [r, g, b];
};