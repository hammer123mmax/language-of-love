/**
 * Shaders for the single instanced draw call that renders all 22,186 word quads.
 *
 * Everything is packed into eight vec4 attributes: WebGL only guarantees 16
 * vertex attribute slots, and the base quad claims position plus uv.
 *
 *   aFrom      vec4  chaotic nebula spawn xyz      | convergeStart
 *   aBud       vec4  closed-bud / cluster xyz      | convergeDur
 *   aTarget    vec4  bloomed surface xyz           | openStart
 *   aParams    vec4  quad width, quad height, openDur, base opacity
 *   aQuatBud   vec4  orientation while closed
 *   aQuatBloom vec4  tangential orientation on the open surface
 *   aColor     vec4  sRGB colour                   | per-instance random seed
 *   aUvBox     vec4  atlas sub-rect: uOffset, vOffset, uScale, vScale
 */

export const wordVertexShader = /* glsl */ `
attribute vec4 aFrom;
attribute vec4 aBud;
attribute vec4 aTarget;
attribute vec4 aParams;
attribute vec4 aQuatBud;
attribute vec4 aQuatBloom;
attribute vec4 aColor;
attribute vec4 aUvBox;

uniform float uTime;
uniform vec4  uCamQuat;
uniform float uFade;
uniform float uRelease;
uniform float uFlutter;
uniform float uNear;
uniform float uFar;

varying vec2 vAtlasUv;
varying vec4 vColor;
varying float vFade;

const float PI = 3.141592653589793;

float easeOutCubic(float x)   { return 1.0 - pow(1.0 - x, 3.0); }
float easeInOutCubic(float x) { return x < 0.5 ? 4.0*x*x*x : 1.0 - pow(-2.0*x + 2.0, 3.0) * 0.5; }

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

vec4 quatAxisAngle(vec3 axis, float angle) {
  float h = angle * 0.5;
  return vec4(axis * sin(h), cos(h));
}

vec4 quatMul(vec4 a, vec4 b) {
  return vec4(
    a.w*b.x + a.x*b.w + a.y*b.z - a.z*b.y,
    a.w*b.y - a.x*b.z + a.y*b.w + a.z*b.x,
    a.w*b.z + a.x*b.y - a.y*b.x + a.z*b.w,
    a.w*b.w - dot(a.xyz, b.xyz)
  );
}

vec4 quatSlerp(vec4 a, vec4 b, float t) {
  float d = dot(a, b);
  if (d < 0.0) { b = -b; d = -d; }
  if (d > 0.9995) return normalize(mix(a, b, t));
  float th = acos(clamp(d, -1.0, 1.0));
  float s  = sin(th);
  if (s < 1e-5) return normalize(a);
  return normalize((a * sin((1.0 - t) * th) + b * sin(t * th)) / s);
}

vec3 rotateByQuat(vec3 v, vec4 q) {
  vec3 t = 2.0 * cross(q.xyz, v);
  return v + q.w * t + cross(q.xyz, t);
}

vec3 rotateY(vec3 v, float a) {
  float c = cos(a), s = sin(a);
  return vec3(c*v.x + s*v.z, v.y, -s*v.x + c*v.z);
}

void main() {
  vec3  spawn       = aFrom.xyz;
  float convStart   = aFrom.w;
  vec3  budPos      = aBud.xyz;
  float convDur     = max(aBud.w, 0.001);
  vec3  targetPos   = aTarget.xyz;
  float openStart   = aTarget.w;
  float openDur     = max(aParams.z, 0.001);
  vec2  quadSize    = aParams.xy;
  float baseOpacity = aParams.w;
  float sd          = aColor.w;

  float k1 = clamp((uTime - convStart) / convDur, 0.0, 1.0);
  float k2 = clamp((uTime - openStart) / openDur, 0.0, 1.0);
  float e1 = easeOutCubic(k1);
  float e2 = easeInOutCubic(k2);

  /* all per-instance randomness is hashed from the seed channel */
  float rndA = hash11(sd * 127.1 + 311.7);
  float rndB = hash11(sd * 269.5 + 183.3);
  float rndC = hash11(sd * 419.2 + 371.9);

  /* --- nebula -> bud, flying in on a swirling arc --- */
  vec3 dir = normalize(spawn + vec3(1e-4, 2e-4, 3e-4));
  vec3 swirlAxis = normalize(cross(dir, vec3(0.0, 1.0, 0.0)) + vec3(1e-4, 1e-4, 1e-4));
  float arc = sin(PI * k1);

  vec3 p = mix(spawn, budPos, e1);
  p += swirlAxis * arc * (1.4 + 4.2 * rndA);
  p.y += arc * (rndB - 0.5) * 3.2;
  p = rotateY(p, arc * (rndA - 0.5) * 1.5);

  /* --- bud -> bloom: petals unfurl, stem cascades down --- */
  p = mix(p, targetPos, e2);

  /* --- subtle surface flutter once settled --- */
  vec4 qLanded = quatSlerp(aQuatBud, aQuatBloom, e2);
  vec3 flutterN = rotateByQuat(vec3(0.0, 0.0, 1.0), qLanded);
  p += flutterN * sin(uTime * 1.5 + rndC * 31.0) * 0.014 * uFlutter * e2;

  /* --- end-of-loop release: words drift off the flower --- */
  vec3 releaseDir = normalize(targetPos - vec3(0.0, 0.4, 0.0) + vec3(1e-3));
  p += releaseDir * uRelease * (1.5 + 7.5 * rndB);
  p.y += uRelease * uRelease * (1.5 + 5.0 * rndA);
  p = rotateY(p, uRelease * (rndC - 0.5) * 1.2);

  /* --- orientation: billboard while floating, tangential once landed --- */
  vec3 tumbleAxis = normalize(
    vec3(hash11(sd * 74.7 + 11.3), hash11(sd * 91.1 + 57.7), hash11(sd * 53.9 + 97.1)) * 2.0 - 1.0
  );
  float tumbleSpeed = 0.22 + hash11(sd * 17.3 + 5.9) * 0.85;
  float tumble = uTime * tumbleSpeed + rndA * 6.2831;
  vec4 qNebula = quatMul(quatAxisAngle(tumbleAxis, tumble * (1.0 - e1 * 0.85)), uCamQuat);
  vec4 q = quatSlerp(qNebula, qLanded, e1);

  /* --- quad corner in the instance frame --- */
  /* words are larger and softer while adrift, tightening as they land */
  vec2 size = quadSize * mix(3.0, 1.0, e1) * (0.5 + 0.5 * e1);
  vec3 corner = vec3(position.x * size.x, position.y * size.y, 0.0);
  vec3 local = p + rotateByQuat(corner, q);

  vec4 world = modelMatrix * vec4(local, 1.0);
  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;

  vAtlasUv = aUvBox.xy + uv * aUvBox.zw;

  float dist = -mv.z;
  /* 1 - smoothstep: GLSL leaves smoothstep undefined when edge0 >= edge1 */
  float depthFade = (1.0 - smoothstep(uNear, uFar, dist)) * smoothstep(0.08, 0.85, dist);
  vFade = depthFade * uFade;
  /* closed words stay translucent so the bud keeps its word texture */
  float openAlpha = mix(0.42, 1.0, e2);
  vColor = vec4(aColor.rgb, baseOpacity * (0.55 + 0.45 * e1) * openAlpha);
}
`

export const wordFragmentShader = /* glsl */ `
precision highp float;

uniform sampler2D uAtlas;
uniform float uGlow;

varying vec2 vAtlasUv;
varying vec4 vColor;
varying float vFade;

void main() {
  /* the atlas is uploaded as a single-channel R8 texture, so the glyph mask
   * lives in .r — reading .a would return the constant 1.0 swizzle */
  float mask = texture2D(uAtlas, vAtlasUv).r;
  if (mask < 0.012) discard;

  float a = pow(mask, 0.88);
  float alpha = a * vColor.a * vFade;
  if (alpha < 0.004) discard;

  /* premultiplied output: dense overlaps saturate toward the petal colour
   * instead of blowing out to white */
  vec3 col = vColor.rgb * (1.0 + uGlow * a * a);
  gl_FragColor = vec4(col * alpha, alpha);
}
`

/* ------------------------------------------------------------------ *
 * Starfield
 * ------------------------------------------------------------------ */
export const starVertexShader = /* glsl */ `
attribute float aSize;
attribute float aPhase;
attribute vec3  aTint;

uniform float uTime;
uniform float uPixelRatio;
uniform float uOpacity;

varying vec3  vTint;
varying float vTwinkle;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;

  float tw = 0.45 + 0.55 * sin(uTime * (0.5 + aPhase * 0.9) + aPhase * 27.0);
  vTwinkle = tw * uOpacity;
  vTint = aTint;

  gl_PointSize = aSize * uPixelRatio * (260.0 / max(-mv.z, 1.0));
}
`

export const starFragmentShader = /* glsl */ `
precision highp float;

varying vec3  vTint;
varying float vTwinkle;

void main() {
  vec2 d = gl_PointCoord - vec2(0.5);
  float r = length(d);
  float a = 1.0 - smoothstep(0.03, 0.5, r);
  a *= a;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vTint * (0.6 + 0.6 * vTwinkle), a * vTwinkle);
}
`
