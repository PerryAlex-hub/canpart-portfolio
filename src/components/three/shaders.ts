/**
 * Shared GLSL for the gallery planes.
 *
 * The vertex stage bends each plane around the corridor axis and adds a
 * velocity-driven ripple, so fast scrolling physically deforms the artwork.
 * The fragment stage does aspect-correct "cover" cropping, a soft vignette,
 * a subtle RGB split that scales with scroll velocity, and a reveal wipe.
 */

export const planeVertex = /* glsl */ `
  uniform float uTime;
  uniform float uVelocity;
  uniform float uBend;
  uniform float uFocus;
  uniform float uHover;

  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vUv = uv;

    vec3 p = position;

    // barrel bend around the corridor axis
    float bx = p.x / max(uBend, 0.0001);
    p.z -= (1.0 - cos(bx)) * uBend * 0.55;

    // velocity ripple — stronger at the edges of the plane
    float edge = abs(uv.x - 0.5) * 2.0;
    p.z += sin(uv.y * 3.1415 + uTime * 0.6) * uVelocity * 0.5 * edge;
    p.x += uVelocity * 0.22 * (uv.y - 0.5);

    // gentle breathing + hover lift
    p.z += sin(uTime * 0.5 + p.y * 0.8) * 0.035;
    p.z += uHover * 0.5;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const planeFragment = /* glsl */ `
  precision highp float;

  uniform sampler2D uTexture;
  uniform vec2 uPlaneSize;
  uniform vec2 uImageSize;
  uniform float uVelocity;
  uniform float uOpacity;
  uniform float uHover;
  uniform float uReveal;
  uniform vec3 uTint;
  uniform float uGrayscale;

  varying vec2 vUv;
  varying float vDepth;

  // aspect-correct cover mapping
  vec2 coverUv(vec2 uv, vec2 planeSize, vec2 imageSize) {
    vec2 s = planeSize / imageSize;
    float scale = max(s.x, s.y);
    vec2 size = imageSize * scale;
    vec2 offset = (planeSize - size) * 0.5 / size;
    return uv * planeSize / size - offset;
  }

  void main() {
    vec2 uv = coverUv(vUv, uPlaneSize, uImageSize);

    // slight hover zoom toward the centre
    uv = (uv - 0.5) * (1.0 - uHover * 0.06) + 0.5;

    float split = clamp(abs(uVelocity), 0.0, 1.0) * 0.012 + uHover * 0.002;
    vec3 col;
    col.r = texture2D(uTexture, uv + vec2(split, 0.0)).r;
    col.g = texture2D(uTexture, uv).g;
    col.b = texture2D(uTexture, uv - vec2(split, 0.0)).b;

    float alpha = texture2D(uTexture, uv).a;

    // desaturate when not focused
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(col, vec3(lum) * uTint, uGrayscale * (1.0 - uHover));

    // vignette on the plane itself
    vec2 c = vUv - 0.5;
    float vig = smoothstep(0.78, 0.26, length(c));
    col *= mix(0.74, 1.0, vig);

    // depth haze toward the corridor vanishing point
    float haze = smoothstep(9.0, 38.0, vDepth);
    col = mix(col, vec3(0.018, 0.028, 0.055), haze * 0.78);

    // reveal wipe, bottom → top (uReveal: 0 = hidden, 1 = fully shown)
    float mask = smoothstep(0.0, 0.35, uReveal * 1.35 - (1.0 - vUv.y));
    float a = uOpacity * (1.0 - haze * 0.5) * mask * alpha;

    if (a < 0.002) discard;
    gl_FragColor = vec4(col, a);
  }
`;

/** Full-screen gradient backdrop with slow drifting noise. */
export const backdropVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

export const backdropFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= uResolution.x / max(uResolution.y, 1.0);

    float t = uTime * 0.045;
    float n = noise(p * 1.4 + vec2(t, -t * 0.7));
    float n2 = noise(p * 2.6 - vec2(t * 1.3, t));

    float d1 = smoothstep(1.25, 0.0, length(p - vec2(-0.75 + n * 0.3, 0.55)));
    float d2 = smoothstep(1.5, 0.0, length(p - vec2(0.9, -0.35 - n2 * 0.25)));
    float d3 = smoothstep(1.7, 0.0, length(p - vec2(0.05, -1.05 + n * 0.2)));

    vec3 col = vec3(0.012, 0.018, 0.035);
    col += uColorA * d1 * uIntensity;
    col += uColorB * d2 * uIntensity;
    col += uColorC * d3 * uIntensity * 0.75;

    // film grain
    col += (hash(uv * uResolution + fract(uTime)) - 0.5) * 0.022;

    gl_FragColor = vec4(col, 1.0);
  }
`;
