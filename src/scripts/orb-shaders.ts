// GLSL for the fluid orb (scripts/orb.ts), unchanged from the approved design.

export const VERTEX_SHADER = `
    attribute vec2 aPos;
    void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
  `;

export const FRAGMENT_SHADER = `
    precision highp float;
    uniform vec2  uRes;
    uniform float uTime;
    uniform float uLevel;
    uniform float uWater;
    uniform vec3  cMain;
    uniform vec3  cLow;
    uniform vec3  cMid;
    uniform vec3  cHigh;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
      for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
      return v;
    }

    void main() {
      float s = min(uRes.x, uRes.y);
      vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / s;   // -0.5..0.5, y up
      float t = uTime;
      float r = length(p);
      float ang = atan(p.y, p.x);

      // Soft "bloop" silhouette that breathes with the level
      float wob = 0.003 * sin(3.0 * ang + t * 1.3) + 0.002 * sin(5.0 * ang - t * 1.7);
      float R = 0.405 + uLevel * 0.07 + wob;

      // Domain-warped fluid inside the orb
      vec2 q = p * 2.4;
      vec2 w  = vec2(fbm(q + vec2(0.0,  t * 0.16)), fbm(q + vec2(5.2, -t * 0.13)));
      vec2 w2 = vec2(fbm(q + 3.0 * w + vec2(1.7, 9.2) + t * 0.10),
                     fbm(q + 3.0 * w + vec2(8.3, 2.8) - t * 0.08));
      float f = fbm(q + 2.6 * w2 + uLevel);

      vec3 col = mix(cLow, cMid, smoothstep(0.25, 0.55, f));
      col = mix(col, cMain, smoothstep(0.35, 0.7, w2.x));
      col = mix(col, cHigh, smoothstep(0.45, 0.85, f + 0.3 * w.y));

      // Bright ribbons where the fluid folds
      float band = smoothstep(0.03, 0.0, abs(f - 0.56));
      col = mix(col, vec3(1.0), band * 0.7);

      // Volume: lighter core, deeper edges, soft top-left highlight
      float d = r / R;
      // Volume without darkening: lighter core, purple toward the edge
      col = mix(col, cLow, smoothstep(0.7, 1.0, d) * 0.35);
      col += 0.35 * smoothstep(0.32, 0.0, length(p - vec2(-0.12, 0.14)));
      col += cHigh * 0.18 * smoothstep(0.88, 1.0, d);          // rim light

      // Watercolor: paper grain + pigment pooling at the edge
      float grain = fbm(p * 42.0 + 7.0);
      col *= 1.0 - uWater * 0.22 * (grain - 0.5);
      col = mix(col, cLow, smoothstep(0.9, 1.0, d) * uWater * 0.3);

      col = clamp(col, 0.0, 1.0);
      float aa = 1.5 / s;
      float alpha = 1.0 - smoothstep(R - aa, R + aa, r);
      gl_FragColor = vec4(col * alpha, alpha);               // premultiplied
    }
  `;
