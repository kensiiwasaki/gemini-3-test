export const VERTEX_SHADER = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const FRAGMENT_SHADER = `
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uSpeed;
uniform float uDistortion; // Controls wave height/steepness
uniform float uZoom;
uniform float uBrightness;
uniform float uContrast;

varying vec2 vUv;

// Simplex 2D noise
vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
           -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
  + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// Height Map Function - layers noise to create waves
float getHeight(vec2 uv, float time) {
    float h = 0.0;
    
    // Large swells
    h += 0.50 * snoise(uv * 1.0 + vec2(time * 0.2, time * 0.1));
    
    // Medium waves
    h += 0.25 * snoise(uv * 2.5 - vec2(time * 0.3, 0.0));
    
    // Small ripples
    h += 0.125 * snoise(uv * 5.0 + vec2(0.0, time * 0.4));
    
    // Fine detail
    h += 0.06 * snoise(uv * 12.0 - vec2(time * 0.5, time * 0.5));
    
    return h;
}

void main() {
  vec2 st = vUv * uZoom;
  float time = uTime * uSpeed;

  // Calculate surface normal using finite difference
  // This tells us which way the "water" is facing at this pixel
  float e = 0.005; // Epsilon for derivative calculation
  
  float h = getHeight(st, time);
  float h_right = getHeight(st + vec2(e, 0.0), time);
  float h_up    = getHeight(st + vec2(0.0, e), time);
  
  // Construct Normal Vector
  // uDistortion affects how steep the waves look
  vec3 normal = normalize(vec3(
      (h - h_right) * uDistortion * 10.0,
      (h - h_up) * uDistortion * 10.0,
      1.0
  ));

  // Lighting Setup
  vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0)); // Looking straight down
  vec3 lightDir = normalize(vec3(-1.0, 1.0, 1.5)); // Light from top-left
  
  // 1. Diffuse Lighting (Base slope shading)
  float diffuse = max(0.0, dot(normal, lightDir));
  
  // 2. Specular Lighting (Shiny reflections)
  vec3 reflectDir = reflect(-lightDir, normal);
  // pow(..., 32.0) controls sharpness of highlight. Higher = sharper (wet look)
  float specular = pow(max(0.0, dot(viewDir, reflectDir)), 20.0 + (uContrast * 20.0));
  
  // Fresnel effect (Edges look different)
  float fresnel = pow(1.0 - max(0.0, dot(viewDir, normal)), 3.0);

  // Composition
  // Deep water (troughs) vs Shallow/Foam (peaks)
  float heightMix = smoothstep(-0.5, 0.5, h);
  
  // Base liquid color
  vec3 liquidColor = mix(uColorA, uColorB, diffuse * 0.5 + heightMix * 0.2);
  
  // Add Specular Highlight (The "wet" part)
  // We tint the highlight slightly with Color B
  vec3 highlightColor = mix(vec3(1.0), uColorB, 0.2);
  
  // Final mix
  vec3 finalColor = liquidColor + (highlightColor * specular * uBrightness);
  
  // Add subtle fresnel glow to edges of waves
  finalColor += uColorB * fresnel * 0.2 * uBrightness;

  // Vignette
  float dist = distance(vUv, vec2(0.5));
  finalColor *= smoothstep(0.9, 0.2, dist);

  gl_FragColor = vec4(finalColor, 1.0);
}
`;

export const INITIAL_CONFIG = {
  speed: 0.4,
  distortion: 2.5, // Controls wave steepness
  zoom: 3.0,
  colorA: '#050505', // Very dark, almost black liquid
  colorB: '#ffffff', // Pure white reflections
  brightness: 1.5,
  contrast: 1.2, // Controls sharpness of reflections
};