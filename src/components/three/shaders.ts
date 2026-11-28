/**
 * "The Hall" — GLSL for the scroll-driven gallery.
 *
 * The scene reads as a real space because of three cues working together:
 * a ground plane with a receding grid, mirrored artwork in that ground,
 * and warm distance fog. The panels themselves stand ON the floor rather
 * than floating, which is what makes the depth legible.
 */

/* ── Artwork panel ───────────────────────────────────────────── */

export const panelVertex = /* glsl */ `
  uniform float uTime;
  uniform float uVelocity;
  uniform float uHover;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vWorld;

  void main() {
    vUv = uv;
    vec3 p = position;

    // the sheet flexes with scroll velocity — strongest at the free edges
    float edge = abs(uv.x - 0.5) * 2.0;
    p.z += sin(uv.y * 3.1415) * uVelocity * 0.35 * edge;
    p.z += sin(uTime * 0.4 + uv.y * 2.0) * 0.02;
    p.z += uHover * 0.22;

    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const panelFragment = /* glsl */ `
  precision highp float;

  uniform sampler2D uTexture;
  uniform vec2 uPlaneSize;
  uniform vec2 uImageSize;
  uniform float uTime;
  uniform float uVelocity;
  uniform float uOpacity;
  uniform float uHover;
  uniform float uReveal;
  uniform float uReflection;   // 1.0 when drawing the mirrored copy
  uniform float uFloorY;
  uniform vec3 uFog;
  uniform vec3 uAccent;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vWorld;

  vec2 coverUv(vec2 uv, vec2 planeSize, vec2 imageSize) {
    vec2 s = planeSize / imageSize;
    float scale = max(s.x, s.y);
    vec2 size = imageSize * scale;
    vec2 offset = (planeSize - size) * 0.5 / size;
    return uv * planeSize / size - offset;
  }

  void main() {
    vec2 uv = coverUv(vUv, uPlaneSize, uImageSize);
    uv = (uv - 0.5) * (1.0 - uHover * 0.04) + 0.5;

    // chromatic split scales with scroll speed
    float split = clamp(abs(uVelocity), 0.0, 1.0) * 0.009;
    vec3 col;
    col.r = texture2D(uTexture, uv + vec2(split, 0.0)).r;
    col.g = texture2D(uTexture, uv).g;
    col.b = texture2D(uTexture, uv - vec2(split, 0.0)).b;
    float texA = texture2D(uTexture, uv).a;

    // warm gallery light: a soft gradient across the sheet
    float light = mix(1.06, 0.80, vUv.y);
    col *= light;

    float alpha = uOpacity * texA;

    if (uReflection > 0.5) {
      // the mirrored copy: dimmer, warmer, and dissolving as it travels
      // away from the floor line
      float drop = clamp((uFloorY - vWorld.y) / 2.6, 0.0, 1.0);
      col = mix(col, uFog, 0.35);
      col *= 0.55;
      alpha *= (1.0 - drop) * 0.4;

      // a little horizontal smear so it reads as a wet floor, not a copy
      vec2 smeared = uv + vec2(sin(vWorld.z * 7.0 + uTime * 0.5) * 0.004 * drop, 0.0);
      col = mix(col, texture2D(uTexture, smeared).rgb * 0.5, 0.45);
    } else {
      // a thin warm edge so each sheet separates from the dark
      vec2 q = abs(vUv - 0.5) * 2.0;
      float frame = smoothstep(0.985, 1.0, max(q.x, q.y));
      col = mix(col, uAccent, frame * 0.55);
    }

    // distance fog — the hall recedes into warm dark
    float fog = smoothstep(9.0, 46.0, vDepth);
    col = mix(col, uFog, fog);
    alpha *= (1.0 - fog * 0.92);

    // reveal wipe, bottom → top
    float mask = smoothstep(0.0, 0.32, uReveal * 1.32 - (1.0 - vUv.y));
    alpha *= mask;

    if (alpha < 0.002) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ── Contact pool: the warm light each sheet casts onto the floor ── */

export const poolVertex = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const poolFragment = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  uniform float uStrength;
  uniform vec3 uFog;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vec2 c = (vUv - 0.5) * 2.0;
    // an elongated pool: tight across the sheet, long away from it
    float d = length(vec2(c.x * 1.0, c.y * 0.65));
    float pool = pow(max(0.0, 1.0 - d), 2.4);
    float fog = smoothstep(10.0, 46.0, vDepth);
    float a = pool * uStrength * (1.0 - fog);
    if (a < 0.003) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;

/* ── Ground plane ────────────────────────────────────────────── */

export const floorVertex = /* glsl */ `
  varying vec3 vWorld;
  varying float vDepth;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const floorFragment = /* glsl */ `
  precision highp float;

  uniform vec3 uFog;
  uniform vec3 uGrid;
  uniform vec3 uAccent;
  uniform float uTime;
  uniform float uCamZ;

  varying vec3 vWorld;
  varying float vDepth;

  void main() {
    // anti-aliased grid using screen-space derivatives
    vec2 cell = vWorld.xz * 0.22;
    vec2 g = abs(fract(cell - 0.5) - 0.5) / fwidth(cell);
    float line = 1.0 - min(min(g.x, g.y), 1.0);

    // the hall floor is darkest at the walls, warmest down the centre
    float centre = 1.0 - clamp(abs(vWorld.x) / 7.0, 0.0, 1.0);
    vec3 col = mix(vec3(0.016, 0.012, 0.010), uGrid * 0.5, line * 0.55);
    col += uAccent * centre * 0.035;

    // a travelling warm sweep, as if light moves with you
    float sweep = exp(-abs(vWorld.z - uCamZ + 7.0) * 0.06);
    col += uAccent * sweep * 0.05 * centre;

    float fog = smoothstep(10.0, 52.0, vDepth);
    col = mix(col, uFog, fog);

    float alpha = 1.0 - fog * 0.7;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ── Backdrop ────────────────────────────────────────────────── */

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
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    p.x *= uResolution.x / max(uResolution.y, 1.0);

    // a warm horizon glow sitting behind the hall
    float horizon = exp(-abs(p.y + 0.12) * 2.6);
    float t = uTime * 0.04;
    float drift = 0.5 + 0.5 * sin(p.x * 0.7 + t);

    vec3 col = vec3(0.030, 0.021, 0.016);
    col += uColorA * horizon * uIntensity * (0.55 + drift * 0.45);
    col += uColorB * exp(-length(p - vec2(0.0, -0.35)) * 1.5) * uIntensity * 0.5;

    col += (hash(vUv * uResolution + fract(uTime)) - 0.5) * 0.018;

    gl_FragColor = vec4(col, 1.0);
  }
`;
