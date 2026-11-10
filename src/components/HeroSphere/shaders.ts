/**
 * Phase 0.4 shaders — virtual studio chrome reflectance.
 *
 * GLSL ES 1.00 (attribute/varying/precision) so the same source runs on both
 * WebGL1 and WebGL2 contexts. The environment is a small analytic studio room:
 * a floor plane, a back wall that closes the room, a front wall (behind the
 * viewer) carrying the key softbox, the secondary panel and the blue strip,
 * and a near-black sky. Reflections are evaluated by intersecting the
 * per-pixel reflected ray with that room, so panels, the horizon seam and the
 * dark regions all belong to one coherent world (no layered gradients, no
 * textures, no environment maps, no external assets).
 *
 * Note on placement: the visible hemisphere reflects the back wall only near
 * the silhouette (normals facing away from camera). Interior reflections
 * therefore come from the front wall, so the dominant softbox lives there.
 *
 * Panel placement is derived from the measured reflection footprint of the
 * visible chrome disc (wall-hit coordinates per screen quadrant), so the
 * panels land where a real studio would reflect. The lens scale is tuned so
 * the disc fills ~90% of the card's short side, matching the SVG fallback.
 *
 * Rendering cost: one fullscreen triangle, analytic intersections only.
 * Static frame drawn on mount and resize. Zero budget impact.
 */

export const VERT_SRC: string = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const FRAG_SRC: string = `
precision mediump float;

uniform vec2 uResolution;

const vec3 SPHERE_CENTER = vec3(0.0, 0.0, 0.0);
const float SPHERE_RADIUS = 1.0;
const vec3 CAMERA_POS = vec3(0.0, 0.0, 3.2);

/* Lens scale. Silhouette half-extent = (R / sqrt(d^2 - R^2)) / FOV_SCALE
   = 0.3290 / 0.731 ~= 0.450, i.e. 90.0% of the card's short side. */
const float FOV_SCALE = 0.731;

/* --- Studio room --------------------------------------------------------- */
const float FLOOR_Y = -1.15;   /* floor plane height                      */
const float BACK_Z = -2.2;     /* wall behind the sphere                   */
const float FRONT_Z = 4.0;     /* wall behind the viewer (studio backdrop) */
const float FLOOR_K = 0.55;    /* floor brightness falloff per unit       */
const float PENUMBRA = 0.24;   /* panel edge softness (world units)      */

/* Front-wall panels (interior reflections).
   Dominant key: a broad, elongated softbox whose footprint spans the
   reflectable front-wall region and reaches down toward the centre. */
const vec2 KEY_CENTER = vec2(-3.8, 3.0);
const vec2 KEY_HALFE = vec2(6.0, 2.3);
/* Secondary softbox: lower-right, clearly separate but sharing the same
   front wall and distance falloff. */
const vec2 FILL_CENTER = vec2(5.4, 0.8);
const vec2 FILL_HALFE = vec2(2.8, 1.5);
/* Thin electric-blue strip just above the horizon. Kept broad enough in
   world space to survive reflection compression. */
const vec2 BLUE_CENTER = vec2(4.0, -0.55);
const vec2 BLUE_HALFE = vec2(3.0, 0.28);

const vec3 FLOOR_BASE = vec3(0.020, 0.022, 0.027);
const vec3 FLOOR_COOL = vec3(0.012, 0.020, 0.036);
const vec3 SKY_BASE = vec3(0.006, 0.007, 0.010);

/* Deterministic liquid pooling of reflections. 0.0 disables it entirely. */
const float WARP_STRENGTH = 0.05;

float hitSphere(vec3 ro, vec3 rd, vec3 center, float radius) {
  vec3 oc = ro - center;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - radius * radius;
  float h = b * b - c;
  if (h < 0.0) return -1.0;
  return -b - sqrt(h);
}

/* Softbox panel: rounded rectangular footprint with a broad lit core.
   The rounded SDF removes the cut-paper corners; coreFalloff gives the panel
   a controlled centre-to-edge gradient. coreFalloff = 0 keeps a flat panel
   (used for the thin blue strip). */
float panelMask(vec2 wp, vec2 center, vec2 halfSize, float coreFalloff) {
  float radius = min(0.8, min(halfSize.x, halfSize.y) * 0.45);
  vec2 q = abs(wp - center) - (halfSize - vec2(radius));
  float dist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
  float edge = 1.0 - smoothstep(0.0, PENUMBRA, dist + PENUMBRA);

  vec2 coreUV = (wp - center) / halfSize;
  float core = 1.0 - coreFalloff *
    smoothstep(0.25, 1.0, length(coreUV * vec2(0.75, 0.85)));
  return edge * core;
}

/* Floor: deep graphite with distance falloff, a cool grazing sheen, and the
   wall/floor corner seam that the ball reflects as its horizon. */
vec3 shadeFloor(vec3 r, float t, vec3 fp) {
  vec3 c = FLOOR_BASE / (1.0 + FLOOR_K * t);
  c += FLOOR_COOL * (1.0 - smoothstep(0.0, 0.30, -r.y)) * 0.6;
  float corner = 1.0 - smoothstep(0.0, 0.28, abs(fp.z - BACK_Z));
  c += vec3(0.26, 0.32, 0.40) * corner * 0.34;
  c += vec3(0.10, 0.20, 0.38) * corner * (1.0 - smoothstep(0.0, 0.15, -r.y)) * 0.5;
  return c;
}

/* Back wall: dark mirror surface + junction seam. Reflected only near the
   silhouette, so it stays a quiet rim with no light panels. */
vec3 shadeBackWall(float t, vec3 wp) {
  float dim = 1.0 / (1.0 + 0.02 * t * t);
  vec3 c = vec3(0.006, 0.007, 0.010) * dim;

  float seam = 1.0 - smoothstep(0.0, 0.10, abs(wp.y - FLOOR_Y));
  c += vec3(0.20, 0.26, 0.34) * seam * dim * 0.28;

  return c;
}

/* Front wall: dark backdrop + key softbox + secondary panel + blue strip.
   Its junction seam continues the horizon across the lower-middle band. */
vec3 shadeFrontWall(float t, vec3 wp) {
  float dim = 1.0 / (1.0 + 0.02 * t * t);
  vec3 c = vec3(0.006, 0.007, 0.010) * dim;

  float key = panelMask(wp.xy, KEY_CENTER, KEY_HALFE, 0.30);
  float fill = panelMask(wp.xy, FILL_CENTER, FILL_HALFE, 0.38);
  float blue = panelMask(wp.xy, BLUE_CENTER, BLUE_HALFE, 0.0);
  c += vec3(1.25, 1.26, 1.30) * key * dim;
  c += vec3(0.90, 0.92, 0.96) * fill * dim * 0.24;

  /* Symmetric taper so the accent fades into the horizon instead of ending
     as a hard-edged dash. */
  float blueT = clamp((wp.x - BLUE_CENTER.x) / BLUE_HALFE.x, -1.0, 1.0);
  float blueTaper = 1.0 - 0.35 * blueT * blueT;
  c += vec3(0.30, 0.55, 1.00) * blue * blueTaper * dim * 0.35;

  float seam = 1.0 - smoothstep(0.0, 0.10, abs(wp.y - FLOOR_Y));
  c += vec3(0.20, 0.26, 0.34) * seam * dim * 0.28;

  return c;
}

/* ACES filmic fit + display gamma. Panel peaks stay bright (~0.85-0.92)
   without clipping; graphite regions remain deep but readable. */
vec3 tone(vec3 x) {
  vec3 a = clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
  return pow(a, vec3(1.0 / 2.2));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
  vec3 rd = normalize(vec3(uv * FOV_SCALE, -1.0));
  vec3 ro = CAMERA_POS;

  float t = hitSphere(ro, rd, SPHERE_CENTER, SPHERE_RADIUS);
  if (t < 0.0) {
    /* Empty pixels stay transparent so the card shows through. */
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    return;
  }

  vec3 p = ro + rd * t;
  vec3 n = normalize(p - SPHERE_CENTER);

  /* Chrome reflection, gently warped so highlights pool like liquid metal. */
  vec3 r = reflect(rd, n);
  float w1 = sin(p.x * 3.1 + p.y * 2.3) * sin(p.y * 2.1 - p.z * 1.7);
  float w2 = sin(p.z * 4.2 - p.x * 1.9) * sin(p.x * 1.3 + p.y * 3.4);
  r = normalize(r + WARP_STRENGTH * vec3(w1, 0.7 * w2, 0.4 * w1 * w2));

  /* --- Analytic room: nearest valid surface along the reflected ray ------ */
  float tFloor = 1.0e9;
  float tBack = 1.0e9;
  float tFront = 1.0e9;

  if (r.y < -0.0001) {
    tFloor = (FLOOR_Y - p.y) / r.y;
    if (tFloor <= 0.0) tFloor = 1.0e9;
  }
  if (r.z < -0.0001) {
    tBack = (BACK_Z - p.z) / r.z;
    if (tBack <= 0.0) tBack = 1.0e9;
  }
  if (r.z > 0.0001) {
    tFront = (FRONT_Z - p.z) / r.z;
    if (tFront <= 0.0) tFront = 1.0e9;
  }

  vec3 env = SKY_BASE;
  if (tBack < tFloor && tBack < tFront) {
    env = shadeBackWall(tBack, p + r * tBack);
  } else if (tFront < tFloor && tFront < tBack) {
    env = shadeFrontWall(tFront, p + r * tFront);
  } else if (tFloor < 1.0e9) {
    env = shadeFloor(r, tFloor, p + r * tFloor);
  }

  /* Chrome Fresnel: near-constant high reflectance (F0 ~ metal), with only
     a slight grazing lift — no broad angle-dependent wash. */
  float fres = pow(1.0 - max(dot(n, -rd), 0.0), 5.0);
  env *= mix(0.90, 1.0, fres);

  /* Fine grazing rim for curvature — silver, cooling toward blue on
     horizon-facing grazing normals only. */
  float flatN = 1.0 - abs(n.y);
  vec3 rim = mix(
    vec3(0.80, 0.83, 0.88),
    vec3(0.42, 0.60, 0.95),
    smoothstep(0.60, 1.0, flatN)
  ) * fres * 0.15;

  vec3 color = env + rim;

  /* Fake contact occlusion near the lower silhouette. */
  color *= mix(1.0, 0.78, smoothstep(0.2, 0.95, -p.y));

  gl_FragColor = vec4(tone(color), 1.0);
}
`;
