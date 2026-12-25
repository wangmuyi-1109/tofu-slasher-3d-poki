/**
 * Tofu Slasher 3D — Faithful 1:1 Zangeki Tofu (斬撃豆腐) WebGL 1.0 Renderer
 * Zero external dependencies: procedural POT Canvas 2D textures, lit shader with
 * Metal/ANGLE safeNorm3 & pow() NaN guards, real fixed 3D world kitchen (Z = +2 -> -20.8)
 * with genuine forward parallax as tofuZ advances 0 -> -16.5, exact 3 Chef variants
 * (Normal Chef / Hard Iaido / Extreme 3-Blade), hair-thin white telegraph + coral board laser
 * streak, incoming 3D 4x4 checkerboard wireframe cage, Phase 6 kitchen wall fracture shards,
 * wet tofu-water stains, defeat dice shatter -> dark-red & black lacquer Miso Soup bowl,
 * and 100% WebGL resource cleanup.
 */

import { BOARD_HALF_W, CHEF_WORLD_Z, WALL_WORLD_Z } from './sim.js';

// --- Minimal Mat4 helpers (column-major Float32Array) ---
function mat4Mul(a, b) {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c += 1) {
    const b0 = b[c * 4];
    const b1 = b[c * 4 + 1];
    const b2 = b[c * 4 + 2];
    const b3 = b[c * 4 + 3];
    out[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
    out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
    out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }
  return out;
}

function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad * 0.5);
  const nf = 1.0 / (near - far);
  const out = new Float32Array(16);
  out[0] = f / Math.max(0.1, aspect);
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = 2 * far * near * nf;
  return out;
}

function mat4LookAt(eye, target, up) {
  let zx = eye[0] - target[0];
  let zy = eye[1] - target[1];
  let zz = eye[2] - target[2];
  const zl = Math.hypot(zx, zy, zz) || 1;
  zx /= zl; zy /= zl; zz /= zl;

  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  const xl = Math.hypot(xx, xy, xz) || 1;
  xx /= xl; xy /= xl; xz /= xl;

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  const out = new Float32Array(16);
  out[0] = xx; out[4] = xy; out[8] = xz; out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
  out[1] = yx; out[5] = yy; out[9] = yz; out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
  out[2] = zx; out[6] = zy; out[10] = zz; out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
  out[3] = 0; out[7] = 0; out[11] = 0; out[15] = 1;
  return out;
}

function mat4TRS(tx, ty, tz, rx, ry, rz, sx, sy, sz) {
  const cx = Math.cos(rx); const sxr = Math.sin(rx);
  const cy = Math.cos(ry); const syr = Math.sin(ry);
  const cz = Math.cos(rz); const szr = Math.sin(rz);

  const r00 = cy * cz + syr * sxr * szr;
  const r01 = cz * syr * sxr - cy * szr;
  const r02 = cx * syr;

  const r10 = cx * szr;
  const r11 = cx * cz;
  const r12 = -sxr;

  const r20 = cy * sxr * szr - cz * syr;
  const r21 = syr * szr + cy * cz * sxr;
  const r22 = cy * cx;

  const out = new Float32Array(16);
  out[0] = r00 * sx; out[1] = r10 * sx; out[2] = r20 * sx; out[3] = 0;
  out[4] = r01 * sy; out[5] = r11 * sy; out[6] = r21 * sy; out[7] = 0;
  out[8] = r02 * sz; out[9] = r12 * sz; out[10] = r22 * sz; out[11] = 0;
  out[12] = tx; out[13] = ty; out[14] = tz; out[15] = 1;
  return out;
}

// --- Unit Geometry Builders (9 floats per vertex: px,py,pz, nx,ny,nz, u,v, cutFlag) ---
function createUnitBoxMesh() {
  const faces = [
    { n: [0, 0, 1], v: [[-0.5, -0.5, 0.5], [0.5, -0.5, 0.5], [0.5, 0.5, 0.5], [-0.5, 0.5, 0.5]] },
    { n: [0, 0, -1], v: [[0.5, -0.5, -0.5], [-0.5, -0.5, -0.5], [-0.5, 0.5, -0.5], [0.5, 0.5, -0.5]] },
    { n: [1, 0, 0], v: [[0.5, -0.5, 0.5], [0.5, -0.5, -0.5], [0.5, 0.5, -0.5], [0.5, 0.5, 0.5]] },
    { n: [-1, 0, 0], v: [[-0.5, -0.5, -0.5], [-0.5, -0.5, 0.5], [-0.5, 0.5, 0.5], [-0.5, 0.5, -0.5]] },
    { n: [0, 1, 0], v: [[-0.5, 0.5, 0.5], [0.5, 0.5, 0.5], [0.5, 0.5, -0.5], [-0.5, 0.5, -0.5]] },
    { n: [0, -1, 0], v: [[-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [0.5, -0.5, 0.5], [-0.5, -0.5, 0.5]] },
  ];
  const uvs = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const idx = [0, 1, 2, 0, 2, 3];
  const data = new Float32Array(faces.length * 6 * 9);
  let p = 0;
  for (let f = 0; f < faces.length; f += 1) {
    const face = faces[f];
    for (let k = 0; k < 6; k += 1) {
      const vi = idx[k];
      const v = face.v[vi];
      const uv = uvs[vi];
      data[p++] = v[0]; data[p++] = v[1]; data[p++] = v[2];
      data[p++] = face.n[0]; data[p++] = face.n[1]; data[p++] = face.n[2];
      data[p++] = uv[0]; data[p++] = uv[1]; data[p++] = 0;
    }
  }
  return { vertices: data, vertexCount: data.length / 9 };
}

function createCylinderMesh(segments = 16) {
  const verts = [];
  const pushV = (x, y, z, nx, ny, nz, u, v) => {
    verts.push(x, y, z, nx, ny, nz, u, v, 0);
  };
  for (let i = 0; i < segments; i += 1) {
    const a0 = (i / segments) * Math.PI * 2;
    const a1 = ((i + 1) / segments) * Math.PI * 2;
    const c0 = Math.cos(a0); const s0 = Math.sin(a0);
    const c1 = Math.cos(a1); const s1 = Math.sin(a1);
    const u0 = i / segments; const u1 = (i + 1) / segments;

    pushV(c0 * 0.5, -0.5, s0 * 0.5, c0, 0, s0, u0, 0);
    pushV(c1 * 0.5, -0.5, s1 * 0.5, c1, 0, s1, u1, 0);
    pushV(c1 * 0.5, 0.5, s1 * 0.5, c1, 0, s1, u1, 1);
    pushV(c0 * 0.5, -0.5, s0 * 0.5, c0, 0, s0, u0, 0);
    pushV(c1 * 0.5, 0.5, s1 * 0.5, c1, 0, s1, u1, 1);
    pushV(c0 * 0.5, 0.5, s0 * 0.5, c0, 0, s0, u0, 1);

    pushV(0, 0.5, 0, 0, 1, 0, 0.5, 0.5);
    pushV(c1 * 0.5, 0.5, s1 * 0.5, 0, 1, 0, 0.5 + c1 * 0.5, 0.5 + s1 * 0.5);
    pushV(c0 * 0.5, 0.5, s0 * 0.5, 0, 1, 0, 0.5 + c0 * 0.5, 0.5 + s0 * 0.5);
  }
  const arr = new Float32Array(verts);
  return { vertices: arr, vertexCount: arr.length / 9 };
}

function createBowlMesh(segments = 24) {
  const rings = [
    { y: 0.0, r: 0.52 },
    { y: 0.14, r: 0.72 },
    { y: 0.36, r: 0.92 },
    { y: 0.58, r: 1.0 },
  ];
  const verts = [];
  const pushV = (x, y, z, nx, ny, nz, u, v, isInner) => {
    verts.push(x, y, z, nx, ny, nz, u, v, isInner);
  };
  for (let r = 0; r < rings.length - 1; r += 1) {
    const r0 = rings[r];
    const r1 = rings[r + 1];
    for (let i = 0; i < segments; i += 1) {
      const a0 = (i / segments) * Math.PI * 2;
      const a1 = ((i + 1) / segments) * Math.PI * 2;
      const c0 = Math.cos(a0); const s0 = Math.sin(a0);
      const c1 = Math.cos(a1); const s1 = Math.sin(a1);
      const u0 = i / segments; const u1 = (i + 1) / segments;
      const v0 = r / (rings.length - 1); const v1 = (r + 1) / (rings.length - 1);

      // Outer shell (black lacquer, u in [0, 0.48])
      pushV(c0 * r0.r, r0.y, s0 * r0.r, c0, 0.25, s0, u0 * 0.45, v0, 0);
      pushV(c1 * r0.r, r0.y, s1 * r0.r, c1, 0.25, s1, u1 * 0.45, v0, 0);
      pushV(c1 * r1.r, r1.y, s1 * r1.r, c1, 0.25, s1, u1 * 0.45, v1, 0);
      pushV(c0 * r0.r, r0.y, s0 * r0.r, c0, 0.25, s0, u0 * 0.45, v0, 0);
      pushV(c1 * r1.r, r1.y, s1 * r1.r, c1, 0.25, s1, u1 * 0.45, v1, 0);
      pushV(c0 * r1.r, r1.y, s0 * r1.r, c0, 0.25, s0, u0 * 0.45, v1, 0);

      // Inner shell (deep vermilion-red lacquer, u in [0.55, 0.98])
      const ir0 = r0.r * 0.92;
      const ir1 = r1.r * 0.92;
      pushV(c0 * ir0, r0.y + 0.02, s0 * ir0, -c0, 0.4, -s0, 0.55 + u0 * 0.42, v0, 0);
      pushV(c1 * ir1, r1.y + 0.02, s1 * ir1, -c1, 0.4, -s1, 0.55 + u1 * 0.42, v1, 0);
      pushV(c1 * ir0, r0.y + 0.02, s1 * ir0, -c1, 0.4, -s1, 0.55 + u1 * 0.42, v0, 0);
      pushV(c0 * ir0, r0.y + 0.02, s0 * ir0, -c0, 0.4, -s0, 0.55 + u0 * 0.42, v0, 0);
      pushV(c0 * ir1, r1.y + 0.02, s0 * ir1, -c0, 0.4, -s0, 0.55 + u0 * 0.42, v1, 0);
      pushV(c1 * ir1, r1.y + 0.02, s1 * ir1, -c1, 0.4, -s1, 0.55 + u1 * 0.42, v1, 0);
    }
  }
  const arr = new Float32Array(verts);
  return { vertices: arr, vertexCount: arr.length / 9 };
}

// --- GLSL Shaders (WebGL 1.0 with safeNorm3 & pow() NaN guards) ---
const LIT_VS = `
precision mediump float;
attribute vec3 aPos;
attribute vec3 aNorm;
attribute vec2 aUv;
attribute float aCut;

uniform mat4 uViewProj;
uniform mat4 uModel;
uniform vec2 uUvScale;
uniform vec2 uUvOffset;

varying vec3 vWorldPos;
varying vec3 vWorldNorm;
varying vec2 vUv;
varying float vCut;

vec3 safeNorm3(vec3 v) {
  float l = length(v);
  return l > 0.0001 ? (v / l) : vec3(0.0, 1.0, 0.0);
}

void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  vWorldPos = wp.xyz;
  vWorldNorm = safeNorm3((uModel * vec4(aNorm, 0.0)).xyz);
  vUv = aUv * uUvScale + uUvOffset;
  vCut = aCut;
  gl_Position = uViewProj * wp;
}
`;

const LIT_FS = `
precision mediump float;

uniform sampler2D uTex;
uniform vec3 uTint;
uniform vec3 uEmissive;
uniform float uSpecPower;
uniform float uSpecStrength;
uniform float uAlpha;
uniform vec3 uCamPos;
uniform float uUltimate;
uniform vec3 uFogColor;

varying vec3 vWorldPos;
varying vec3 vWorldNorm;
varying vec2 vUv;
varying float vCut;

vec3 safeNorm3(vec3 v) {
  float l = length(v);
  return l > 0.0001 ? (v / l) : vec3(0.0, 1.0, 0.0);
}

void main() {
  vec3 N = safeNorm3(vWorldNorm);
  vec3 V = safeNorm3(uCamPos - vWorldPos);
  vec4 texCol = texture2D(uTex, vUv);

  // Freshly sliced tofu interior gets subtle warm wet gloss
  vec3 base = texCol.rgb * uTint * mix(1.0, 1.06, vCut);

  // Overhead warm-white linear kitchen LED strip tracking above player & board
  vec3 lightPos = vec3(0.1, 4.6, uCamPos.z - 5.2);
  vec3 L = safeNorm3(lightPos - vWorldPos);
  float diff = max(dot(N, L), 0.0);

  vec3 H = safeNorm3(L + V);
  float spec = pow(max(dot(N, H), 0.0), max(2.0, uSpecPower)) * (uSpecStrength + vCut * 0.22);

  // Subtle cool kitchen fill + crimson Ultimate phase rim
  vec3 rimL = safeNorm3(vec3(-2.6, 2.5, -16.0));
  float rimDiff = max(dot(N, rimL), 0.0);
  vec3 warmKey = mix(vec3(1.04, 0.98, 0.90), vec3(1.16, 0.56, 0.44), uUltimate * 0.65);
  vec3 rimCol = mix(vec3(0.24, 0.28, 0.34), vec3(0.95, 0.18, 0.14), uUltimate);
  vec3 ambient = mix(vec3(0.30, 0.28, 0.25), vec3(0.32, 0.14, 0.12), uUltimate * 0.72);

  vec3 color = base * (ambient + warmKey * diff * 0.85 + rimCol * rimDiff * 0.30);
  color += warmKey * spec + uEmissive;

  // Gentle distance atmospheric depth (keeps Chef clearly visible even at 300cm!)
  float dist = length(uCamPos - vWorldPos);
  float fogF = clamp((dist - 14.0) / 24.0, 0.0, 0.55);
  color = mix(color, uFogColor, fogF);

  gl_FragColor = vec4(color, uAlpha);
}
`;

// --- Procedural POT Canvas Texture Generators ---
function makeCanvasTex(size, drawFn) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) drawFn(ctx, size);
  return c;
}

function buildProceduralCanvases() {
  return {
    hinoki: makeCanvasTex(256, (ctx, s) => {
      const g = ctx.createLinearGradient(0, 0, s, 0);
      g.addColorStop(0, '#C99E6B');
      g.addColorStop(0.5, '#DFB987');
      g.addColorStop(1, '#C59A66');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s, s);
      // Fine cypress grain
      for (let i = 0; i < 84; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 82, 38, 0.10)' : 'rgba(255, 240, 210, 0.10)';
        ctx.fillRect((i * 19) % s, 0, 2 + (i % 3), s);
      }
      // Subtle knife scratch marks across board
      ctx.strokeStyle = 'rgba(84, 52, 24, 0.18)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 28; i += 1) {
        const y = (i * 9 + 5) % s;
        ctx.beginPath();
        ctx.moveTo(14, y);
        ctx.lineTo(s - 14, y + ((i % 3) - 1) * 3);
        ctx.stroke();
      }
    }),

    tofu: makeCanvasTex(128, (ctx, s) => {
      // Matte ivory silk tofu block
      ctx.fillStyle = '#F6F1E6';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 160; i += 1) {
        const x = (i * 37) % s;
        const y = (i * 53) % s;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(218, 206, 186, 0.16)' : 'rgba(255, 255, 255, 0.22)';
        ctx.fillRect(x, y, 3, 2);
      }
    }),

    tileWall: makeCanvasTex(256, (ctx, s) => {
      // Olive-grey kitchen tile backsplash
      ctx.fillStyle = '#3E423B';
      ctx.fillRect(0, 0, s, s);
      const cols = 8;
      const rows = 8;
      const tw = s / cols;
      const th = s / rows;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const shade = ((r * 7 + c * 13) % 5) * 3;
          ctx.fillStyle = `rgb(${68 + shade}, ${72 + shade}, ${64 + shade})`;
          ctx.fillRect(c * tw + 2, r * th + 2, tw - 4, th - 4);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
          ctx.fillRect(c * tw + 2, r * th + 2, tw - 4, 3);
        }
      }
    }),

    creamCounter: makeCanvasTex(256, (ctx, s) => {
      // Matte cream kitchen counter
      ctx.fillStyle = '#CFC8BA';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 60; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(120,112,98,0.06)' : 'rgba(255,252,245,0.08)';
        ctx.fillRect(0, (i * 7) % s, s, 2);
      }
    }),

    chefCoat: makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#F2EFE9';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(0,0,0,0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < s; i += 8) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, s); ctx.stroke();
      }
    }),

    sakeLabel: makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#1E2C1F';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#F2EAD8';
      ctx.fillRect(18, 24, s - 36, s - 48);
      ctx.fillStyle = '#B8251E';
      ctx.fillRect(s / 2 - 10, 36, 20, 20);
      ctx.fillStyle = '#1C1612';
      ctx.fillRect(s / 2 - 4, 62, 8, 28);
    }),

    blueJar: makeCanvasTex(128, (ctx, s) => {
      const g = ctx.createLinearGradient(0, 0, 0, s);
      g.addColorStop(0, '#3B6488');
      g.addColorStop(0.5, '#294A68');
      g.addColorStop(1, '#1C354C');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = 'rgba(220, 238, 255, 0.14)';
      ctx.fillRect(0, 18, s, 8);
      ctx.fillRect(0, s - 26, s, 6);
    }),

    lacquerBowl: makeCanvasTex(128, (ctx, s) => {
      // Left half: glossy black lacquer exterior; right half: deep vermilion-red lacquer interior
      ctx.fillStyle = '#161312';
      ctx.fillRect(0, 0, s / 2, s);
      ctx.fillStyle = '#8F1E16';
      ctx.fillRect(s / 2, 0, s / 2, s);
      ctx.fillStyle = '#B8291E';
      ctx.fillRect(s / 2, 0, s / 2, 16);
    }),

    copper: makeCanvasTex(128, (ctx, s) => {
      const g = ctx.createLinearGradient(0, 0, s, s);
      g.addColorStop(0, '#9E5630');
      g.addColorStop(0.5, '#D88754');
      g.addColorStop(1, '#7D3E1F');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s, s);
    }),

    misoSoup: makeCanvasTex(256, (ctx, s) => {
      const g = ctx.createRadialGradient(s / 2, s / 2, 12, s / 2, s / 2, s / 2);
      g.addColorStop(0, '#C98A3A');
      g.addColorStop(0.65, '#9F6220');
      g.addColorStop(1, '#6E3F12');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 18; i += 1) {
        ctx.strokeStyle = 'rgba(246, 209, 134, 0.22)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(s / 2, s / 2, 20 + i * 6, i * 0.6, i * 0.6 + 1.8);
        ctx.stroke();
      }
    }),

    white: makeCanvasTex(16, (ctx, s) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, s, s);
    }),
  };
}

export class IzakayaRenderer3D {
  constructor(glCanvas) {
    this.canvas = glCanvas;
    this.gl = null;
    this._textures = [];
    this._buffers = [];
    this._programs = [];
    this.tex = {};
    this.meshes = {};
    this.tofuBuf = null;
    this.chunkBuf = null;
    this.program = null;
    this.locs = {};
    this.disposed = false;
    this.lastAspect = 16 / 9;
    this.lastFovDeg = 46;

    this._initGL();
  }

  _initGL() {
    const gl =
      this.canvas.getContext('webgl', { alpha: false, antialias: true, preserveDrawingBuffer: true }) ||
      this.canvas.getContext('experimental-webgl', { alpha: false, antialias: true, preserveDrawingBuffer: true });
    if (!gl) return;
    this.gl = gl;

    this.program = this._createProgram(LIT_VS, LIT_FS);
    if (!this.program) return;

    this.locs = {
      aPos: gl.getAttribLocation(this.program, 'aPos'),
      aNorm: gl.getAttribLocation(this.program, 'aNorm'),
      aUv: gl.getAttribLocation(this.program, 'aUv'),
      aCut: gl.getAttribLocation(this.program, 'aCut'),
      uViewProj: gl.getUniformLocation(this.program, 'uViewProj'),
      uModel: gl.getUniformLocation(this.program, 'uModel'),
      uUvScale: gl.getUniformLocation(this.program, 'uUvScale'),
      uUvOffset: gl.getUniformLocation(this.program, 'uUvOffset'),
      uTex: gl.getUniformLocation(this.program, 'uTex'),
      uTint: gl.getUniformLocation(this.program, 'uTint'),
      uEmissive: gl.getUniformLocation(this.program, 'uEmissive'),
      uSpecPower: gl.getUniformLocation(this.program, 'uSpecPower'),
      uSpecStrength: gl.getUniformLocation(this.program, 'uSpecStrength'),
      uAlpha: gl.getUniformLocation(this.program, 'uAlpha'),
      uCamPos: gl.getUniformLocation(this.program, 'uCamPos'),
      uUltimate: gl.getUniformLocation(this.program, 'uUltimate'),
      uFogColor: gl.getUniformLocation(this.program, 'uFogColor'),
    };

    const canvases = buildProceduralCanvases();
    for (const key of Object.keys(canvases)) {
      this.tex[key] = this._createTextureFromCanvas(canvases[key]);
    }

    this.meshes.box = this._uploadStaticMesh(createUnitBoxMesh());
    this.meshes.cyl = this._uploadStaticMesh(createCylinderMesh(16));
    this.meshes.bowl = this._uploadStaticMesh(createBowlMesh(24));

    this.tofuBuf = this._createBuffer();
    this.chunkBuf = this._createBuffer();

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }

  _createProgram(vsSrc, fsSrc) {
    const gl = this.gl;
    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, vsSrc);
    gl.compileShader(vs);
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, fsSrc);
    gl.compileShader(fs);

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    this._programs.push(prog);
    return prog;
  }

  _createTextureFromCanvas(canvas) {
    const gl = this.gl;
    const t = gl.createTexture();
    this._textures.push(t);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
    return t;
  }

  _createBuffer() {
    const gl = this.gl;
    const b = gl.createBuffer();
    this._buffers.push(b);
    return b;
  }

  _uploadStaticMesh(mesh) {
    const gl = this.gl;
    const buf = this._createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
    return { buf, count: mesh.vertexCount };
  }

  _bindMeshBuffer(buf) {
    const gl = this.gl;
    const stride = 9 * 4;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    if (this.locs.aPos >= 0) {
      gl.enableVertexAttribArray(this.locs.aPos);
      gl.vertexAttribPointer(this.locs.aPos, 3, gl.FLOAT, false, stride, 0);
    }
    if (this.locs.aNorm >= 0) {
      gl.enableVertexAttribArray(this.locs.aNorm);
      gl.vertexAttribPointer(this.locs.aNorm, 3, gl.FLOAT, false, stride, 3 * 4);
    }
    if (this.locs.aUv >= 0) {
      gl.enableVertexAttribArray(this.locs.aUv);
      gl.vertexAttribPointer(this.locs.aUv, 2, gl.FLOAT, false, stride, 6 * 4);
    }
    if (this.locs.aCut >= 0) {
      gl.enableVertexAttribArray(this.locs.aCut);
      gl.vertexAttribPointer(this.locs.aCut, 1, gl.FLOAT, false, stride, 8 * 4);
    }
  }

  _drawMesh(meshObj, modelMat, texKey, opts = {}) {
    const gl = this.gl;
    if (!meshObj || meshObj.count <= 0) return;

    const tint = opts.tint || [1, 1, 1];
    const emissive = opts.emissive || [0, 0, 0];
    const uvScale = opts.uvScale || [1, 1];
    const uvOffset = opts.uvOffset || [0, 0];
    const specPower = opts.specPower ?? 24.0;
    const specStrength = opts.specStrength ?? 0.22;
    const alpha = opts.alpha ?? 1.0;

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex[texKey] || this.tex.white);
    gl.uniform1i(this.locs.uTex, 0);
    gl.uniformMatrix4fv(this.locs.uModel, false, modelMat);
    gl.uniform2f(this.locs.uUvScale, uvScale[0], uvScale[1]);
    gl.uniform2f(this.locs.uUvOffset, uvOffset[0], uvOffset[1]);
    gl.uniform3f(this.locs.uTint, tint[0], tint[1], tint[2]);
    gl.uniform3f(this.locs.uEmissive, emissive[0], emissive[1], emissive[2]);
    gl.uniform1f(this.locs.uSpecPower, specPower);
    gl.uniform1f(this.locs.uSpecStrength, specStrength);
    gl.uniform1f(this.locs.uAlpha, alpha);

    this._bindMeshBuffer(meshObj.buf);
    gl.drawArrays(gl.TRIANGLES, 0, meshObj.count);
  }

  _drawDynamicPoly(buf, meshData, modelMat, texKey, opts = {}) {
    const gl = this.gl;
    if (!meshData || meshData.vertexCount <= 0) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, meshData.vertices, gl.STATIC_DRAW);
    this._drawMesh({ buf, count: meshData.vertexCount }, modelMat, texKey, opts);
  }

  resize(cssW, cssH, dpr = 1) {
    if (!this.canvas) return;
    const safeDpr = Math.min(2, Math.max(1, Number(dpr) || 1));
    this.canvas.width = Math.max(1, Math.round((Number(cssW) || 1280) * safeDpr));
    this.canvas.height = Math.max(1, Math.round((Number(cssH) || 720) * safeDpr));
  }

  render(sim) {
    const gl = this.gl;
    if (!gl || !this.program || this.disposed) return;

    const w = this.canvas.width || 1280;
    const h = this.canvas.height || 720;
    gl.viewport(0, 0, w, h);

    const aspect = w / Math.max(1, h);
    this.lastAspect = aspect;

    const ult = sim.ultimateBlend || 0;
    const bgR = 0.09 + ult * 0.14;
    const bgG = 0.095 - ult * 0.04;
    const bgB = 0.088 - ult * 0.035;
    gl.clearColor(bgR, bgG, bgB, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.useProgram(this.program);
    gl.uniform1f(this.locs.uUltimate, ult);
    gl.uniform3f(this.locs.uFogColor, bgR, bgG, bgB);

    // Defeat: first 0.95s shows diced tofu shattering on the cutting board, then Miso Soup bowl!
    if (sim.state === 'defeat' && sim.resultTimer >= 0.95) {
      this._renderMisoSoupScene(sim, aspect);
      return;
    }

    this._renderKitchenScene(sim, aspect);
  }

  _renderKitchenScene(sim, aspect) {
    const gl = this.gl;
    const isWide = aspect >= 1.15;
    const tofuZ = sim.tofuZ || 0;

    const shX = (Math.sin(sim.time * 62) * 0.07) * sim.shake;
    const shY = (Math.cos(sim.time * 74) * 0.05) * sim.shake;

    // Camera physically tracks behind tofuZ along -Z (~13 deg downward pitch)
    let camPos = [sim.tofuX * 0.16 + shX, 1.48 + shY, tofuZ + 2.55];
    let lookAt = [sim.tofuX * 0.10, 0.55, tofuZ - 5.5];

    if (sim.state === 'title') {
      camPos = [Math.sin(sim.time * 0.35) * 0.18, 1.48, 2.55];
      lookAt = [0, 0.52, -5.5];
    } else if (sim.state === 'victory') {
      const t = Math.min(1, sim.resultTimer * 0.85);
      camPos = [0.75 * Math.sin(t * 1.2) + shX, 1.44 + shY, tofuZ + 2.45 - t * 0.55];
      lookAt = [0, 1.35, CHEF_WORLD_Z];
    }

    const fovDeg = isWide ? 46 : 54;
    this.lastFovDeg = fovDeg;
    const proj = mat4Perspective((fovDeg * Math.PI) / 180, aspect, 0.1, 48.0);
    const view = mat4LookAt(camPos, lookAt, [0, 1, 0]);
    const viewProj = mat4Mul(proj, view);

    gl.uniformMatrix4fv(this.locs.uViewProj, false, viewProj);
    gl.uniform3f(this.locs.uCamPos, camPos[0], camPos[1], camPos[2]);

    // 1. REAL FIXED 3D WORLD FINITE 300cm CUTTING BOARD (Z = +1.2 -> -17.2)
    const boardLen = 18.4;
    const boardCenterZ = -8.0;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, -0.09, boardCenterZ, 0, 0, 0, BOARD_HALF_W * 2, 0.18, boardLen),
      'hinoki',
      { uvScale: [1.2, 7.2], specPower: 34, specStrength: 0.24 }
    );
    // Matte cream kitchen counter beneath & flanking the finite cutting board
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, -0.52, -8.2, 0, 0, 0, 14.5, 0.70, 21.0),
      'creamCounter',
      { uvScale: [5.0, 7.0], specPower: 14, specStrength: 0.08 }
    );

    // Subtle fixed-world 50cm edge notch markers on the cutting board (Z = -2.75, -5.5, ..., -16.5)
    for (let seg = 1; seg <= 6; seg += 1) {
      const mz = -(seg * 50 / 300) * 16.5;
      for (const side of [-1, 1]) {
        this._drawMesh(
          this.meshes.box,
          mat4TRS(side * (BOARD_HALF_W - 0.12), 0.004, mz, 0, 0, 0, 0.20, 0.005, 0.028),
          'white',
          { tint: [0.55, 0.36, 0.20], specPower: 16, specStrength: 0.1 }
        );
      }
    }

    // 1b. Wet Dark Circular Tofu-Water Stains pinned at fixed world (x, z)
    for (let i = 0; i < sim.waterStains.length; i += 1) {
      const st = sim.waterStains[i];
      if (st.z > camPos[2]) continue;
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(st.x, 0.003, st.z, 0, 0, 0, st.r * 2, 0.004, st.r * 2),
        'white',
        { tint: [0.42, 0.30, 0.18], specPower: 64, specStrength: 0.55, alpha: 0.42 }
      );
    }

    // 2. FLANKING BLACK-METAL INDUSTRIAL SHELVES IN FIXED 3D WORLD SPACE
    // Placed at Z = -2.5, -6.5, -10.5, -14.5 on both Left (-3.35) & Right (+3.35)
    const shelfZs = [-2.5, -6.5, -10.5, -14.5];
    for (let sIdx = 0; sIdx < shelfZs.length; sIdx += 1) {
      const sz = shelfZs[sIdx];
      if (sz > camPos[2] + 2.0) continue;
      for (const side of [-1, 1]) {
        const sx = side * 3.35;
        // 2 black-metal vertical uprights
        for (const dz of [-1.25, 1.25]) {
          this._drawMesh(
            this.meshes.box,
            mat4TRS(sx, 1.45, sz + dz, 0, 0, 0, 0.08, 3.2, 0.08),
            'white',
            { tint: [0.12, 0.13, 0.14], specPower: 32, specStrength: 0.28 }
          );
        }
        // 3 horizontal shelf decks
        for (const sy of [0.65, 1.55, 2.45]) {
          this._drawMesh(
            this.meshes.box,
            mat4TRS(sx, sy, sz, 0, 0, 0, 0.92, 0.06, 2.75),
            'white',
            { tint: [0.14, 0.15, 0.16], specPower: 28, specStrength: 0.22 }
          );
        }

        // Packed props on shelves (sake/soy bottles, blue ceramic jars, stacked bowls, copper pots)
        const bxBase = sx - side * 0.12;
        // Lower shelf: sake & soy bottles
        for (let k = 0; k < 3; k += 1) {
          const pz = sz - 0.8 + k * 0.72;
          this._drawMesh(
            this.meshes.cyl,
            mat4TRS(bxBase, 1.02, pz, 0, 0, 0, 0.20, 0.64, 0.20),
            k === 1 ? 'blueJar' : 'sakeLabel',
            { specPower: 42, specStrength: 0.42 }
          );
          // Bottle neck
          this._drawMesh(
            this.meshes.cyl,
            mat4TRS(bxBase, 1.42, pz, 0, 0, 0, 0.075, 0.20, 0.075),
            'white',
            { tint: [0.16, 0.20, 0.16], specPower: 42, specStrength: 0.4 }
          );
        }
        // Middle shelf: blue ceramic jars & stacked ceramic bowls
        this._drawMesh(
          this.meshes.cyl,
          mat4TRS(bxBase, 1.88, sz - 0.62, 0, 0, 0, 0.34, 0.56, 0.34),
          'blueJar',
          { specPower: 46, specStrength: 0.48 }
        );
        for (let b = 0; b < 3; b += 1) {
          this._drawMesh(
            this.meshes.bowl,
            mat4TRS(bxBase, 1.60 + b * 0.14, sz + 0.45, 0, 0, 0, 0.28, 0.22, 0.28),
            'lacquerBowl',
            { specPower: 38, specStrength: 0.35 }
          );
        }
        // Upper shelf: copper pots
        this._drawMesh(
          this.meshes.cyl,
          mat4TRS(bxBase, 2.74, sz + ((sIdx % 2) * 0.4 - 0.2), 0, 0, 0, 0.56, 0.48, 0.56),
          'copper',
          { specPower: 52, specStrength: 0.55 }
        );
      }
    }

    // 3. OVERHEAD LINEAR WARM-WHITE CEILING LED STRIP (runs along entire kitchen length)
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, 4.35, -9.0, 0, 0, 0, 0.34, 0.08, 22.0),
      'white',
      {
        tint: [1.0, 0.97, 0.90],
        emissive: sim.ultimateBlend > 0.35 ? [0.95, 0.45, 0.35] : [0.95, 0.92, 0.84],
        specStrength: 0.05,
      }
    );

    // 4. BACK KITCHEN AT WALL_WORLD_Z = -20.8 (Olive-grey tile, range hood, gas burners, hanging pans)
    const frac = sim.ultimateBlend || 0;
    if (frac < 0.85) {
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0, 2.4, WALL_WORLD_Z, 0, 0, 0, 18.0, 7.6, 0.3),
        'tileWall',
        { uvScale: [6.0, 2.5], specPower: 22, specStrength: 0.18, alpha: 1.0 - frac * 0.7 }
      );
    }

    // Stainless-steel commercial range hood above the back stove
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, 3.55, WALL_WORLD_Z + 1.05, 0, 0, 0, 7.2, 0.85, 1.9),
      'white',
      { tint: [0.70, 0.73, 0.75], specPower: 54, specStrength: 0.52 }
    );
    // Range hood flue duct
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, 4.5, WALL_WORLD_Z + 0.85, 0, 0, 0, 2.6, 1.2, 1.1),
      'white',
      { tint: [0.64, 0.67, 0.70], specPower: 48, specStrength: 0.45 }
    );

    // Hanging pans & copper pots under the hood / rack
    for (const px of [-3.6, -2.2, 2.2, 3.6]) {
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(px, 2.75, WALL_WORLD_Z + 0.75, Math.PI * 0.5, 0, 0, 0.62, 0.12, 0.62),
        px < 0 ? 'copper' : 'white',
        { tint: px < 0 ? [1, 1, 1] : [0.22, 0.23, 0.25], specPower: 50, specStrength: 0.52 }
      );
    }

    // Back commercial stove deck + GLOWING CYAN-BLUE GAS STOVE BURNERS!
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, 0.55, WALL_WORLD_Z + 1.15, 0, 0, 0, 8.2, 1.1, 1.6),
      'white',
      { tint: [0.22, 0.24, 0.26], specPower: 38, specStrength: 0.35 }
    );
    const flamePulse = 0.88 + 0.12 * Math.sin(sim.time * 19.0);
    for (const bx of [-2.4, -1.2, 1.2, 2.4]) {
      // Cast iron burner grate
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(bx, 1.12, WALL_WORLD_Z + 1.15, 0, 0, 0, 0.56, 0.04, 0.56),
        'white',
        { tint: [0.12, 0.13, 0.14], specPower: 20, specStrength: 0.15 }
      );
      // Glowing cyan-blue gas flame ring
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(bx, 1.16, WALL_WORLD_Z + 1.15, 0, sim.time * 2.0, 0, 0.42 * flamePulse, 0.09, 0.42 * flamePulse),
        'white',
        {
          tint: [0.30, 0.92, 1.0],
          emissive: [0.12 * flamePulse, 0.78 * flamePulse, 1.0 * flamePulse],
          alpha: 0.88,
        }
      );
    }

    // Phase 6 Kitchen-Shredder Ultimate: drifting dark/lit 3D wall & shelf shards behind Chef!
    if (frac > 0.04 && sim.kitchenShards) {
      for (let i = 0; i < sim.kitchenShards.length; i += 1) {
        const sh = sim.kitchenShards[i];
        const f = frac;
        const sx = sh.baseX + sh.driftX * f * 2.2;
        const sy = sh.baseY + sh.driftY * f * 1.8;
        const sz = sh.baseZ + sh.driftZ * f * 1.6;
        const rx = sim.time * sh.rotSpeedX * f;
        const ry = sim.time * sh.rotSpeedY * f;
        this._drawMesh(
          this.meshes.box,
          mat4TRS(sx, sy, sz, rx, ry, rx * 0.5, sh.sx, sh.sy, sh.sz),
          sh.lit ? 'tileWall' : 'white',
          {
            tint: sh.lit ? [0.62, 0.56, 0.52] : [0.14, 0.13, 0.14],
            emissive: sh.lit ? [0.35 * f, 0.10 * f, 0.08 * f] : [0.05 * f, 0.02 * f, 0.02 * f],
            specPower: 24,
            specStrength: 0.22,
          }
        );
      }
    }

    // 5. EXACT 1:1 CHEF 3D MODEL AT CHEF_WORLD_Z = -18.0
    this._renderChef(sim, CHEF_WORLD_Z);

    // 6. PLAYER'S LIVE SLICED 3D TOFU BLOCK (crisp glide, NO bouncy hop or goofy squash!)
    if (sim.state === 'defeat') {
      // Shattered uniform diced tofu cubes scattering across the board!
      for (let i = 0; i < sim.defeatDice.length; i += 1) {
        const d = sim.defeatDice[i];
        this._drawMesh(
          this.meshes.box,
          mat4TRS(d.x, d.y, d.z, d.rx, d.ry, d.rz, d.size, d.size, d.size),
          'tofu',
          { tint: [0.98, 0.96, 0.91], specPower: 22, specStrength: 0.16 }
        );
      }
    } else {
      let tofuPosX = sim.tofuX;
      let tofuPosY = 0;
      let tofuPosZ = tofuZ;
      let tofuRx = 0;
      const tofuRz = sim.tofuTilt; // Subtle micro-tilt <= 0.04 rad

      if (sim.state === 'victory') {
        const t = Math.min(1.0, sim.resultTimer / 0.42);
        const ease = 1 - Math.pow(1 - t, 2);
        if (sim.resultTimer <= 0.42) {
          tofuPosX = sim.tofuX * (1 - ease);
          tofuPosY = ease * 1.85 + Math.sin(t * Math.PI) * 0.45;
          tofuPosZ = tofuZ + (CHEF_WORLD_Z + 0.35 - tofuZ) * ease;
          tofuRx = -t * Math.PI * 1.4;
        } else {
          const rt = Math.min(1.5, sim.resultTimer - 0.42);
          tofuPosX = rt * 0.25;
          tofuPosY = Math.max(0.22, 1.85 - rt * rt * 1.2);
          tofuPosZ = CHEF_WORLD_Z + 0.35 + rt * 0.7;
          tofuRx = -Math.PI * 1.4 - rt * 2.0;
        }
      }

      const tofuMat = mat4TRS(tofuPosX, tofuPosY, tofuPosZ, tofuRx, 0, tofuRz, 1, 1, 1);
      this._drawDynamicPoly(this.tofuBuf, sim.tofuMesh, tofuMat, 'tofu', {
        tint: [0.99, 0.98, 0.95],
        specPower: 20,
        specStrength: 0.14,
      });
    }

    // 7. SEVERED TUMBLING 3D TOFU SLABS (at their real 3D world Z)
    for (let i = 0; i < sim.chunks.length; i += 1) {
      const c = sim.chunks[i];
      const alpha = Math.max(0, Math.min(1, c.life / 0.55));
      const cMat = mat4TRS(c.x, c.y, c.z, c.rx, c.ry, c.rz, 1, 1, 1);
      this._drawDynamicPoly(this.chunkBuf, c.mesh, cMat, 'tofu', {
        tint: [0.98, 0.96, 0.92],
        specPower: 22,
        specStrength: 0.16,
        alpha,
      });
    }

    // 8. TELEGRAPH RAYS, BOARD CORAL STREAKS & INCOMING 3D 4x4 CHECKERBOARD WIREFRAME CAGES
    for (let i = 0; i < sim.activeSlashes.length; i += 1) {
      const sl = sim.activeSlashes[i];
      if (sl.isCage) {
        this._renderIncomingDiceCage(sim, sl);
      } else {
        this._renderTelegraph(sim, sl);
      }
    }

    // 9. THICK BLOOM-HEAVY WHITE + CORAL-PINK STRIKE BEAMS (~180ms)
    for (let i = 0; i < sim.slashArcs.length; i += 1) {
      this._renderSlashArc(sim.slashArcs[i]);
    }

    // 10. CRUMB / SPARK PARTICLES
    this._renderParticles(sim);
  }

  _renderChef(sim, chefZ) {
    const mode = sim.difficulty;
    const koAngle = sim.state === 'victory' && sim.koImpactPlayed
      ? Math.min(1.15, (sim.resultTimer - 0.42) * 2.6)
      : 0;
    const bob = Math.sin(sim.time * 2.8) * 0.025;

    const coatTint =
      mode === 'hard' ? [0.12, 0.17, 0.34] : // Dark navy/indigo samurai kimono
      mode === 'extreme' ? [0.11, 0.11, 0.12] : // Black outfit
      [0.96, 0.95, 0.93]; // White chef coat

    // Torso (scaled slightly heroic so Chef looms huge at 30cm & stays readable at 300cm)
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, 1.02 + bob, chefZ - koAngle * 0.35, -koAngle * 0.55, 0, 0, 1.24, 1.38, 0.64),
      'chefCoat',
      { tint: coatTint, specPower: 14, specStrength: 0.10 }
    );

    if (mode === 'normal') {
      // Wrap-front chef coat lapel line + dark navy/black apron
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0.08, 1.15 + bob, chefZ + 0.33 - koAngle * 0.35, -koAngle * 0.55, 0, 0.22, 0.05, 0.95, 0.03),
        'white',
        { tint: [0.76, 0.74, 0.70] }
      );
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0, 0.46 + bob, chefZ + 0.08 - koAngle * 0.22, -koAngle * 0.35, 0, 0, 1.28, 0.56, 0.58),
        'white',
        { tint: [0.10, 0.12, 0.18], specPower: 12, specStrength: 0.08 }
      );
    } else if (mode === 'hard') {
      // White inner V-collar + pleated dark hakama
      for (const side of [-1, 1]) {
        this._drawMesh(
          this.meshes.box,
          mat4TRS(side * 0.12, 1.56 + bob, chefZ + 0.33 - koAngle * 0.4, -koAngle * 0.55, 0, side * 0.45, 0.09, 0.42, 0.04),
          'white',
          { tint: [0.96, 0.96, 0.98] }
        );
      }
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0, 0.42 + bob, chefZ + 0.06 - koAngle * 0.22, -koAngle * 0.35, 0, 0, 1.34, 0.62, 0.62),
        'white',
        { tint: [0.09, 0.11, 0.18] }
      );
    } else {
      // Extreme (3-BLADE): dark brown trim + dark brown obi sash
      for (const side of [-1, 1]) {
        this._drawMesh(
          this.meshes.box,
          mat4TRS(side * 0.14, 1.48 + bob, chefZ + 0.33 - koAngle * 0.4, -koAngle * 0.55, 0, side * 0.38, 0.09, 0.52, 0.04),
          'white',
          { tint: [0.36, 0.22, 0.12] }
        );
      }
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0, 0.52 + bob, chefZ + 0.06 - koAngle * 0.22, -koAngle * 0.35, 0, 0, 1.28, 0.34, 0.60),
        'white',
        { tint: [0.32, 0.19, 0.11] }
      );
    }

    // Head
    const headY = 2.02 + bob - koAngle * 0.20;
    const headZ = chefZ - koAngle * 0.72;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, headY, headZ, -koAngle * 0.85, 0, 0, 0.64, 0.68, 0.60),
      'white',
      { tint: [0.92, 0.76, 0.64], specPower: 18, specStrength: 0.10 }
    );

    // Headgear / Hair per mode
    if (mode === 'normal') {
      // Short white cylindrical sushi-chef cap with grey band
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(0, headY + 0.50, headZ, -koAngle * 0.85, 0, 0, 0.74, 0.40, 0.74),
        'chefCoat',
        { tint: [0.97, 0.96, 0.94] }
      );
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(0, headY + 0.33, headZ, -koAngle * 0.85, 0, 0, 0.76, 0.09, 0.76),
        'white',
        { tint: [0.46, 0.47, 0.49] }
      );
    } else if (mode === 'hard') {
      // Long parted dark hair (no hat!)
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0, headY + 0.32, headZ - 0.04, -koAngle * 0.85, 0, 0, 0.70, 0.18, 0.68),
        'white',
        { tint: [0.09, 0.09, 0.11] }
      );
      for (const side of [-1, 1]) {
        this._drawMesh(
          this.meshes.box,
          mat4TRS(side * 0.35, headY - 0.04, headZ - 0.02, -koAngle * 0.85, 0, side * 0.08, 0.14, 0.88, 0.56),
          'white',
          { tint: [0.09, 0.09, 0.11] }
        );
      }
    } else {
      // Extreme: dark hair + headband
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0, headY + 0.32, headZ - 0.02, -koAngle * 0.85, 0, 0, 0.68, 0.16, 0.64),
        'white',
        { tint: [0.10, 0.10, 0.11] }
      );
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0, headY + 0.21, headZ, -koAngle * 0.85, 0, 0, 0.68, 0.12, 0.64),
        'white',
        { tint: [0.22, 0.15, 0.12] }
      );
    }

    // Stern eyes + angled dark eyebrows
    const eyeGlow = Math.max(sim.chefAnim.glint, sim.ultimateBlend * 0.85);
    const eyeEmissive = sim.koImpactPlayed
      ? [0.95, 0.85, 0.2]
      : [0.90 * eyeGlow, 0.35 * eyeGlow, 0.28 * eyeGlow];
    for (const side of [-1, 1]) {
      const ex = side * 0.14;
      // Stern eye
      this._drawMesh(
        this.meshes.box,
        mat4TRS(ex, headY + 0.03, headZ + 0.31, 0, 0, sim.koImpactPlayed ? 0.6 : 0, 0.11, 0.045, 0.03),
        'white',
        { tint: [0.10, 0.08, 0.08], emissive: eyeEmissive }
      );
      // Angled dark eyebrow
      this._drawMesh(
        this.meshes.box,
        mat4TRS(ex, headY + 0.11, headZ + 0.315, 0, 0, -side * 0.24, 0.15, 0.036, 0.03),
        'white',
        { tint: [0.10, 0.08, 0.08] }
      );
    }

    // Arms & Blades
    const swing = sim.chefAnim.swingTimer > 0
      ? Math.sin((sim.chefAnim.swingTimer / 0.22) * Math.PI)
      : 0;
    const dual = (mode === 'normal' && sim.chefAnim.dualKnives) || mode === 'extreme';
    const bladeEmissive = [0.22 + eyeGlow * 0.45, 0.18 + eyeGlow * 0.25, 0.16 + eyeGlow * 0.2];

    // Right arm + primary blade
    const rSwing = sim.chefAnim.swingSide >= 0 ? swing : swing * 0.25;
    const rArmRx = -0.35 - rSwing * 1.45;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0.82, 1.32 + bob, chefZ + 0.30, rArmRx, 0, -0.18, 0.30, 0.82, 0.30),
      'chefCoat',
      { tint: coatTint }
    );
    // Primary knife / katana
    const bladeLen = mode === 'hard' ? 1.55 : 1.25;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0.76, 1.05 + bob - rSwing * 0.4, chefZ + 0.96, rArmRx + 0.35, 0, 0, 0.045, 0.15, bladeLen),
      'white',
      { tint: [0.93, 0.96, 1.0], emissive: bladeEmissive, specPower: 64, specStrength: 0.78 }
    );
    // Round brass tsuba for Hard (IAIDO) katana
    if (mode === 'hard') {
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(0.76, 1.15 + bob - rSwing * 0.2, chefZ + 0.48, Math.PI * 0.5, 0, 0, 0.22, 0.03, 0.22),
        'copper',
        { tint: [0.95, 0.78, 0.36], specPower: 52, specStrength: 0.6 }
      );
    }

    // Left arm + secondary blade (Dual knives 100-300cm in Normal, or Extreme)
    const lSwing = sim.chefAnim.swingSide < 0 ? swing : swing * 0.25;
    const lArmRx = -0.35 - lSwing * 1.45;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(-0.82, 1.32 + bob, chefZ + 0.30, lArmRx, 0, 0.18, 0.30, 0.82, 0.30),
      'chefCoat',
      { tint: coatTint }
    );
    if (dual) {
      this._drawMesh(
        this.meshes.box,
        mat4TRS(-0.76, 1.05 + bob - lSwing * 0.4, chefZ + 0.96, lArmRx + 0.35, 0, 0, 0.045, 0.15, 1.25),
        'white',
        { tint: [0.93, 0.96, 1.0], emissive: bladeEmissive, specPower: 64, specStrength: 0.78 }
      );
    }

    // 3-BLADE (Extreme): 3rd blade gripped horizontally in mouth!
    if (mode === 'extreme') {
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0.16, headY - 0.16, headZ + 0.36, 0, 0.10, 0.05, 1.45, 0.09, 0.032),
        'white',
        { tint: [0.95, 0.97, 1.0], emissive: [0.55, 0.20, 0.18], specPower: 64, specStrength: 0.8 }
      );
    }
  }

  _renderTelegraph(sim, slash) {
    const progress = Math.max(0, Math.min(1, slash.elapsed / Math.max(0.05, slash.telegraph)));
    const pulse = 0.88 + 0.12 * Math.sin(sim.time * 26);
    const angleZ = Math.atan2(slash.ny, slash.nx);
    const tofuZ = sim.tofuZ || 0;

    // 1. ALWAYS draw glowing pink/coral laser streak (落刀处) on the wooden cutting board surface!
    // (In Phase 4 Invisible Slashes, this board streak is the ONLY clue!)
    const boardAlpha = slash.phantom ? (0.48 + progress * 0.42) : (0.62 + progress * 0.35);
    const boardCol = slash.iaido ? [0.55, 0.85, 1.0] : [1.0, 0.42, 0.46];
    const streakLen = Math.max(4.5, Math.abs(CHEF_WORLD_Z - tofuZ) + 1.5);
    const streakCenterZ = (tofuZ + 1.2 + CHEF_WORLD_Z) * 0.5;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(slash.x, 0.012, streakCenterZ, 0, 0, 0, 0.024 + progress * 0.018, 0.008, streakLen),
      'white',
      {
        tint: boardCol,
        emissive: [boardCol[0] * 1.15 * pulse, boardCol[1] * 0.95 * pulse, boardCol[2] * 0.95 * pulse],
        alpha: boardAlpha,
      }
    );

    // 2. Hair-thin glowing white ray across 3D cutting plane (COMPLETELY HIDDEN when slash.phantom!)
    if (!slash.phantom) {
      const airAlpha = 0.55 + progress * 0.45;
      const airCol = slash.iaido ? [0.75, 0.94, 1.0] : [1.0, 0.98, 0.98];
      this._drawMesh(
        this.meshes.box,
        mat4TRS(slash.x, slash.y + 0.24, tofuZ, 0, 0, angleZ, 0.010, 2.6, 0.018),
        'white',
        {
          tint: airCol,
          emissive: [airCol[0] * 1.25 * pulse, airCol[1] * 1.20 * pulse, airCol[2] * 1.20 * pulse],
          alpha: airAlpha,
        }
      );
      // Subtle depth tracer line running from chef toward cutting plane
      this._drawMesh(
        this.meshes.box,
        mat4TRS(slash.x, slash.y + 0.24, streakCenterZ, 0, 0, angleZ, 0.006, 1.8, streakLen),
        'white',
        {
          tint: airCol,
          emissive: [airCol[0] * 0.55, airCol[1] * 0.42, airCol[2] * 0.45],
          alpha: airAlpha * 0.14,
        }
      );
    }
  }

  /** Incoming 3D 4x4 Checkerboard Wireframe Cage (Phase 3: 100-150cm) physically traveling down one lane */
  _renderIncomingDiceCage(sim, cage) {
    const halfW = cage.halfW || (BOARD_HALF_W * 0.42);
    const cz = cage.currentZ;
    const tofuZ = sim.tofuZ || 0;
    const cageH = 1.15;
    const cageDepth = 0.45;

    // Pink/coral guide rails along the cutting board marking the lethal lane!
    const railLen = Math.max(4.0, Math.abs(CHEF_WORLD_Z - tofuZ) + 1.5);
    const railCenterZ = (tofuZ + 1.2 + CHEF_WORLD_Z) * 0.5;
    for (const side of [-1, 1]) {
      this._drawMesh(
        this.meshes.box,
        mat4TRS(cage.x + side * halfW, 0.014, railCenterZ, 0, 0, 0, 0.032, 0.010, railLen),
        'white',
        { tint: [1.0, 0.42, 0.48], emissive: [1.0, 0.38, 0.44], alpha: 0.9 }
      );
    }

    // 4x4 Glowing White Wireframe Grid Bars advancing toward tofuZ!
    const barCol = [1.0, 0.99, 0.99];
    const barEm = [1.15, 1.10, 1.12];
    // 5 vertical bars across the lane width
    for (let i = 0; i <= 4; i += 1) {
      const gx = (cage.x - halfW) + (i / 4) * (halfW * 2);
      this._drawMesh(
        this.meshes.box,
        mat4TRS(gx, cageH * 0.5 + 0.04, cz, 0, 0, 0, 0.018, cageH, 0.022),
        'white',
        { tint: barCol, emissive: barEm, alpha: 0.92 }
      );
    }
    // 5 horizontal bars from board to top of cage
    for (let j = 0; j <= 4; j += 1) {
      const gy = 0.06 + (j / 4) * cageH;
      this._drawMesh(
        this.meshes.box,
        mat4TRS(cage.x, gy, cz, 0, 0, 0, halfW * 2, 0.018, 0.022),
        'white',
        { tint: barCol, emissive: barEm, alpha: 0.92 }
      );
    }
    // Outer depth frame bars so it reads unmistakably as a 3D incoming wireframe cage
    for (const sx of [-1, 1]) {
      for (const sy of [0.06, cageH + 0.06]) {
        this._drawMesh(
          this.meshes.box,
          mat4TRS(cage.x + sx * halfW, sy, cz - cageDepth * 0.5, 0, 0, 0, 0.022, 0.022, cageDepth),
          'white',
          { tint: [1.0, 0.55, 0.58], emissive: [1.0, 0.45, 0.50], alpha: 0.85 }
        );
      }
    }
  }

  /** Thick bloom-heavy bright white strike beam with warm coral-pink core (~180ms) */
  _renderSlashArc(arc) {
    const t = Math.max(0, Math.min(1, arc.life / arc.maxLife));
    const angleZ = Math.atan2(arc.ny, arc.nx);
    const az = arc.z ?? 0;

    // Outer bloom-heavy bright white beam
    this._drawMesh(
      this.meshes.box,
      mat4TRS(arc.x, arc.y + 0.24, az, 0, 0, angleZ, 0.11 * t + 0.024, 3.2, 2.2),
      'white',
      {
        tint: [1.0, 0.98, 0.98],
        emissive: [1.5, 1.45, 1.45],
        alpha: t * 0.92,
      }
    );
    // Warm coral-pink core along the cutting plane & board
    this._drawMesh(
      this.meshes.box,
      mat4TRS(arc.x, 0.022, az - 1.4, 0, 0, 0, 0.09 * t + 0.02, 0.018, 4.8),
      'white',
      {
        tint: [1.0, 0.45, 0.48],
        emissive: [1.4, 0.45, 0.48],
        alpha: t * 0.95,
      }
    );
  }

  _renderParticles(sim) {
    for (let i = 0; i < sim.particles.length; i += 1) {
      const pt = sim.particles[i];
      const a = Math.max(0, Math.min(1, pt.life / pt.maxLife));
      const isSpark = pt.kind === 'spark';
      const isSteam = pt.kind === 'steam';
      const s = pt.size * (isSteam ? (0.72 + (1 - a) * 0.95) : a);
      this._drawMesh(
        isSteam ? this.meshes.cyl : this.meshes.box,
        mat4TRS(pt.x, pt.y, pt.z, isSteam ? 0 : pt.life * 4, pt.life * 3, 0, s, isSteam ? s * 1.35 : s, s),
        'white',
        {
          tint: isSpark ? [1.0, 0.85, 0.32] : isSteam ? [0.95, 0.94, 0.92] : [0.98, 0.96, 0.90],
          emissive: isSpark ? [1.0, 0.65, 0.15] : [0, 0, 0],
          alpha: isSteam ? a * 0.16 : a * 0.92,
        }
      );
    }
  }

  /** Live 3D Dark-Red & Black Lacquer Miso Soup Bowl Scene on Defeat (<10% tofu) */
  _renderMisoSoupScene(sim, aspect) {
    const gl = this.gl;
    const t = sim.resultTimer - 0.95;
    const orbit = t * 0.34;
    const camPos = [Math.sin(orbit) * 2.75, 2.35, Math.cos(orbit) * 2.75];
    const lookAt = [0, 0.25, 0];

    const proj = mat4Perspective((46 * Math.PI) / 180, aspect, 0.1, 30.0);
    const view = mat4LookAt(camPos, lookAt, [0, 1, 0]);
    gl.uniformMatrix4fv(this.locs.uViewProj, false, mat4Mul(proj, view));
    gl.uniform3f(this.locs.uCamPos, camPos[0], camPos[1], camPos[2]);

    // Hinoki tray beneath the miso bowl
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, -0.08, 0, 0, 0, 0, 8.8, 0.16, 8.8),
      'hinoki',
      { uvScale: [3.2, 3.2], specPower: 30, specStrength: 0.25 }
    );

    // Glossy Black exterior & Deep Vermilion-Red interior Lacquer Miso Soup Bowl
    this._drawMesh(
      this.meshes.bowl,
      mat4TRS(0, 0.0, 0, 0, 0, 0, 1.05, 1.12, 1.05),
      'lacquerBowl',
      { specPower: 56, specStrength: 0.52 }
    );

    // Swirling golden-amber Miso Broth surface
    this._drawMesh(
      this.meshes.cyl,
      mat4TRS(0, 0.46, 0, 0, t * 0.16, 0, 1.82, 0.04, 1.82),
      'misoSoup',
      { specPower: 40, specStrength: 0.35 }
    );

    // Floating diced tofu cubes bobbing in the broth
    for (let i = 0; i < sim.misoCubes.length; i += 1) {
      const c = sim.misoCubes[i];
      const bob = Math.sin(t * 2.4 + c.phase) * 0.024;
      this._drawMesh(
        this.meshes.box,
        mat4TRS(c.x, 0.48 + bob, c.z, bob * 3, c.rot + t * 0.25, bob * 2, c.size, c.size, c.size),
        'tofu',
        { tint: [1.0, 0.98, 0.93], specPower: 26, specStrength: 0.18 }
      );
    }

    // Green scallion rings & dark wakame seaweed floating on top
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      const r = 0.26 + (i % 3) * 0.19;
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(Math.cos(a) * r, 0.495, Math.sin(a) * r, 0, a, 0, 0.08, 0.02, 0.08),
        'white',
        { tint: i % 2 === 0 ? [0.28, 0.68, 0.22] : [0.12, 0.24, 0.14] }
      );
    }

    // Wooden chopsticks resting across the rim
    for (const offset of [-0.06, 0.06]) {
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0.1, 0.66, 0.62 + offset, 0, 0.16, 0, 2.25, 0.032, 0.032),
        'hinoki',
        { tint: [0.78, 0.56, 0.34] }
      );
    }

    // Rising soft steam particles
    this._renderParticles(sim);
  }

  destroy() {
    if (this.disposed) return;
    this.disposed = true;
    const gl = this.gl;
    if (!gl) return;

    for (let i = 0; i < this._textures.length; i += 1) {
      if (this._textures[i]) gl.deleteTexture(this._textures[i]);
    }
    this._textures.length = 0;

    for (let i = 0; i < this._buffers.length; i += 1) {
      if (this._buffers[i]) gl.deleteBuffer(this._buffers[i]);
    }
    this._buffers.length = 0;

    for (let i = 0; i < this._programs.length; i += 1) {
      if (this._programs[i]) gl.deleteProgram(this._programs[i]);
    }
    this._programs.length = 0;

    this.tex = {};
    this.meshes = {};
    this.tofuBuf = null;
    this.chunkBuf = null;
    this.program = null;
  }
}
