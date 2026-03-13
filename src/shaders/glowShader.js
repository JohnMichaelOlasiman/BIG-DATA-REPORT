/* ============================================================
   Shader: Neon glow for 3D objects
   ============================================================ */

export const glowVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const glowFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - abs(dot(normal, viewDir)), 3.0);

    float pulse = 0.8 + 0.2 * sin(uTime * 2.0);
    vec3 glow = uColor * fresnel * uIntensity * pulse;

    gl_FragColor = vec4(glow, fresnel * 0.8);
  }
`;

/* Particle shader for data nodes */
export const particleVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.5 + aPhase) * 0.3;
    pos.x += cos(uTime * 0.3 + aPhase * 1.5) * 0.2;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * uPixelRatio * (200.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;

    float dist = length(mvPosition.xyz);
    vAlpha = smoothstep(50.0, 5.0, dist);
    vColor = color;
  }
`;

export const particleFragmentShader = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec2 center = gl_PointCoord - 0.5;
    float dist = length(center);
    if (dist > 0.5) discard;

    float alpha = smoothstep(0.5, 0.1, dist) * vAlpha;
    vec3 glow = vColor + vec3(0.3) * smoothstep(0.3, 0.0, dist);

    gl_FragColor = vec4(glow, alpha * 0.8);
  }
`;
