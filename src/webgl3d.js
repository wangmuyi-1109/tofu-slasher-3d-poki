/**
 * Tofu Slasher 3D — Moody 3D Japanese Izakaya / Omakase Kitchen WebGL 1.0 Renderer
 * Zero external dependencies: procedural POT Canvas 2D textures, lit + additive shaders
 * with Metal/ANGLE NaN guards, dynamic sliced 3D tofu mesh, tumbling severed chunks,
 * animated 3D Chef (mode-specific outfits & 1/2/3 blades), telegraph beams,
 * 3D wireframe checkerboard dicing cage, live 3D Steaming Miso Soup defeat scene,
 * Slow-Mo Tofu Headbutt KO victory scene, and 100% WebGL resource cleanup.
 */

import { BOARD_HALF_W, TOTAL_DISTANCE_CM } from './sim.js';

// --- Minimal Mat4 helpers (column-major Float32Array) ---
function mat4Identity() {
  const m = new Float32Array(16);
  m[0] = 1; m[5] = 1; m[10] = 1; m[15] = 1;
  return m;
}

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
  let zl = Math.hypot(zx, zy, zz) || 1;
  zx /= zl; zy /= zl; zz /= zl;

  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  let xl = Math.hypot(xx, xy, xz) || 1;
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

  // R = Ry * Rx * Rz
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
    // +Z
    { n: [0, 0, 1], v: [[-0.5, -0.5, 0.5], [0.5, -0.5, 0.5], [0.5, 0.5, 0.5], [-0.5, 0.5, 0.5]] },
    // -Z
    { n: [0, 0, -1], v: [[0.5, -0.5, -0.5], [-0.5, -0.5, -0.5], [-0.5, 0.5, -0.5], [0.5, 0.5, -0.5]] },
    // +X
    { n: [1, 0, 0], v: [[0.5, -0.5, 0.5], [0.5, -0.5, -0.5], [0.5, 0.5, -0.5], [0.5, 0.5, 0.5]] },
    // -X
    { n: [-1, 0, 0], v: [[-0.5, -0.5, -0.5], [-0.5, -0.5, 0.5], [-0.5, 0.5, 0.5], [-0.5, 0.5, -0.5]] },
    // +Y
    { n: [0, 1, 0], v: [[-0.5, 0.5, 0.5], [0.5, 0.5, 0.5], [0.5, 0.5, -0.5], [-0.5, 0.5, -0.5]] },
    // -Y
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

    // Side quad
    pushV(c0 * 0.5, -0.5, s0 * 0.5, c0, 0, s0, u0, 0);
    pushV(c1 * 0.5, -0.5, s1 * 0.5, c1, 0, s1, u1, 0);
    pushV(c1 * 0.5, 0.5, s1 * 0.5, c1, 0, s1, u1, 1);
    pushV(c0 * 0.5, -0.5, s0 * 0.5, c0, 0, s0, u0, 0);
    pushV(c1 * 0.5, 0.5, s1 * 0.5, c1, 0, s1, u1, 1);
    pushV(c0 * 0.5, 0.5, s0 * 0.5, c0, 0, s0, u0, 1);

    // Top cap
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
  const pushV = (x, y, z, nx, ny, nz, u, v) => {
    verts.push(x, y, z, nx, ny, nz, u, v, 0);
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

      // Outer shell
      pushV(c0 * r0.r, r0.y, s0 * r0.r, c0, 0.25, s0, u0, v0);
      pushV(c1 * r0.r, r0.y, s1 * r0.r, c1, 0.25, s1, u1, v0);
      pushV(c1 * r1.r, r1.y, s1 * r1.r, c1, 0.25, s1, u1, v1);
      pushV(c0 * r0.r, r0.y, s0 * r0.r, c0, 0.25, s0, u0, v0);
      pushV(c1 * r1.r, r1.y, s1 * r1.r, c1, 0.25, s1, u1, v1);
      pushV(c0 * r1.r, r1.y, s0 * r1.r, c0, 0.25, s0, u0, v1);

      // Inner shell (slightly smaller)
      const ir0 = r0.r * 0.92;
      const ir1 = r1.r * 0.92;
      pushV(c0 * ir0, r0.y + 0.02, s0 * ir0, -c0, 0.4, -s0, u0, v0);
      pushV(c1 * ir1, r1.y + 0.02, s1 * ir1, -c1, 0.4, -s1, u1, v1);
      pushV(c1 * ir0, r0.y + 0.02, s1 * ir0, -c1, 0.4, -s1, u1, v0);
      pushV(c0 * ir0, r0.y + 0.02, s0 * ir0, -c0, 0.4, -s0, u0, v0);
      pushV(c0 * ir1, r1.y + 0.02, s0 * ir1, -c0, 0.4, -s0, u0, v1);
      pushV(c1 * ir1, r1.y + 0.02, s1 * ir1, -c1, 0.4, -s1, u1, v1);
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
  vec3 base = texCol.rgb * uTint * mix(1.0, 1.08, vCut);

  // Warm overhead omakase pendant spotlight
  vec3 lightPos = vec3(0.2, 4.4, -1.2);
  vec3 L = safeNorm3(lightPos - vWorldPos);
  float diff = max(dot(N, L), 0.0);

  vec3 H = safeNorm3(L + V);
  float spec = pow(max(dot(N, H), 0.0), max(2.0, uSpecPower)) * (uSpecStrength + vCut * 0.25);

  // Cool izakaya rim fill + crimson Ultimate phase rim
  vec3 rimL = safeNorm3(vec3(-2.5, 2.2, -5.0));
  float rimDiff = max(dot(N, rimL), 0.0);
  vec3 warmKey = mix(vec3(1.08, 0.94, 0.78), vec3(1.18, 0.56, 0.42), uUltimate * 0.65);
  vec3 rimCol = mix(vec3(0.24, 0.22, 0.28), vec3(0.95, 0.16, 0.12), uUltimate);
  vec3 ambient = mix(vec3(0.24, 0.19, 0.15), vec3(0.30, 0.12, 0.10), uUltimate * 0.75);

  vec3 color = base * (ambient + warmKey * diff * 0.92 + rimCol * rimDiff * 0.35);
  color += warmKey * spec + uEmissive;

  // Distance atmospheric fog
  float dist = length(uCamPos - vWorldPos);
  float fogF = clamp((dist - 5.5) / 17.0, 0.0, 0.82);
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
      g.addColorStop(0, '#C99B66');
      g.addColorStop(0.5, '#E2BA84');
      g.addColorStop(1, '#C59660');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s, s);
      // Fine cypress wood grain lines
      for (let i = 0; i < 90; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 82, 38, 0.12)' : 'rgba(255, 236, 200, 0.11)';
        ctx.fillRect((i * 19) % s, 0, 2 + (i % 3), s);
      }
      // Subtle chef knife scars across board
      ctx.strokeStyle = 'rgba(92, 54, 24, 0.16)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 24; i += 1) {
        const y = (i * 11 + 7) % s;
        ctx.beginPath();
        ctx.moveTo(16, y);
        ctx.lineTo(s - 16, y + ((i % 3) - 1) * 4);
        ctx.stroke();
      }
      // Warm specular center highlight strip
      const sheen = ctx.createLinearGradient(0, 0, s, 0);
      sheen.addColorStop(0, 'rgba(255,245,220,0)');
      sheen.addColorStop(0.5, 'rgba(255,245,220,0.16)');
      sheen.addColorStop(1, 'rgba(255,245,220,0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, s, s);
    }),

    tofu: makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#FBF6EC';
      ctx.fillRect(0, 0, s, s);
      // Subtle silk tofu curd micro-texture
      for (let i = 0; i < 180; i += 1) {
        const x = (i * 37) % s;
        const y = (i * 53) % s;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(220, 205, 180, 0.18)' : 'rgba(255, 255, 255, 0.28)';
        ctx.fillRect(x, y, 3, 2);
      }
    }),

    woodWall: makeCanvasTex(256, (ctx, s) => {
      ctx.fillStyle = '#1E140E';
      ctx.fillRect(0, 0, s, s);
      const slats = 16;
      const w = s / slats;
      for (let i = 0; i < slats; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? '#2D1D14' : '#25170F';
        ctx.fillRect(i * w + 2, 0, w - 4, s);
        ctx.fillStyle = 'rgba(255, 196, 128, 0.06)';
        ctx.fillRect(i * w + 2, 0, 2, s);
      }
    }),

    counterDark: makeCanvasTex(256, (ctx, s) => {
      ctx.fillStyle = '#241811';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 48; i += 1) {
        ctx.fillStyle = 'rgba(0,0,0,0.14)';
        ctx.fillRect(0, (i * 9) % s, s, 2);
      }
    }),

    chefCoat: makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#F2EDE4';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(0,0,0,0.06)';
      ctx.lineWidth = 1;
      for (let i = 0; i < s; i += 8) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, s); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(s, i); ctx.stroke();
      }
    }),

    sakeLabel: makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#1E2D1F';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#F5ECD8';
      ctx.fillRect(18, 22, s - 36, s - 44);
      ctx.fillStyle = '#B8251E';
      ctx.fillRect(s / 2 - 12, 34, 24, 24);
      ctx.fillStyle = '#1C1612';
      ctx.fillRect(s / 2 - 4, 64, 8, 30);
    }),

    ceramic: makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#2B2420';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#8F271E';
      ctx.fillRect(0, 0, s, 18);
      for (let i = 0; i < 40; i += 1) {
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        ctx.fillRect((i * 29) % s, (i * 41) % s, 4, 2);
      }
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
      // Swirling dashi miso clouds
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

    // Compile shader program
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

    // Upload procedural POT textures
    const canvases = buildProceduralCanvases();
    for (const key of Object.keys(canvases)) {
      this.tex[key] = this._createTextureFromCanvas(canvases[key]);
    }

    // Create static mesh buffers
    this.meshes.box = this._uploadStaticMesh(createUnitBoxMesh());
    this.meshes.cyl = this._uploadStaticMesh(createCylinderMesh(16));
    this.meshes.bowl = this._uploadStaticMesh(createBowlMesh(24));

    // Create reusable dynamic buffers for sliced tofu & severed chunks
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
    const bgR = 0.08 + ult * 0.14;
    const bgG = 0.055 - ult * 0.025;
    const bgB = 0.042 - ult * 0.015;
    gl.clearColor(bgR, bgG, bgB, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.useProgram(this.program);
    gl.uniform1f(this.locs.uUltimate, ult);
    gl.uniform3f(this.locs.uFogColor, bgR, bgG, bgB);

    if (sim.state === 'defeat') {
      this._renderMisoSoupScene(sim, aspect);
      return;
    }

    this._renderKitchenScene(sim, aspect);
  }

  _renderKitchenScene(sim, aspect) {
    const gl = this.gl;
    const progress = Math.max(0, Math.min(1, sim.distanceTraveled / TOTAL_DISTANCE_CM));
    const isWide = aspect >= 1.15;

    // Camera shake
    const shX = (Math.sin(sim.time * 62) * 0.08) * sim.shake;
    const shY = (Math.cos(sim.time * 74) * 0.06) * sim.shake;

    // Camera position: behind-the-tofu perspective, full-bleed across 16:9 desktop & 9:16 mobile
    let camPos = [sim.tofuX * 0.22 + shX, isWide ? 1.52 + shY : 1.56 + shY, isWide ? 2.45 : 2.55];
    let lookAt = [sim.tofuX * 0.12, isWide ? 0.56 : 0.58, -3.5];

    if (sim.state === 'title') {
      camPos = [Math.sin(sim.time * 0.35) * 0.22, isWide ? 1.44 : 1.48, isWide ? 2.65 : 2.85];
      lookAt = [0, 0.22, -2.6];
    } else if (sim.state === 'victory') {
      const t = Math.min(1, sim.resultTimer * 0.85);
      camPos = [0.85 * Math.sin(t * 1.2) + shX, 1.42 + shY, 2.05 - t * 0.55];
      lookAt = [0, 1.15, -2.0];
    }

    const fovDeg = isWide ? 46 : 54;
    this.lastFovDeg = fovDeg;
    const proj = mat4Perspective((fovDeg * Math.PI) / 180, aspect, 0.1, 45.0);
    const view = mat4LookAt(camPos, lookAt, [0, 1, 0]);
    const viewProj = mat4Mul(proj, view);

    gl.uniformMatrix4fv(this.locs.uViewProj, false, viewProj);
    gl.uniform3f(this.locs.uCamPos, camPos[0], camPos[1], camPos[2]);

    // 1. Hinoki Cutting Board & Dark Walnut Counter Base (scrolling wood grain + full 16:9 reach)
    const scrollWorld = sim.distanceTraveled * 0.055;
    const boardLen = 18.0;
    const boardZ = -5.2;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, -0.09, boardZ, 0, 0, 0, BOARD_HALF_W * 2, 0.18, boardLen),
      'hinoki',
      { uvScale: [1.2, 6.4], uvOffset: [0, -scrollWorld * 0.36], specPower: 38, specStrength: 0.32 }
    );
    // Counter dark under-apron (extends across full 16:9 izakaya bar counter)
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, -0.58, boardZ, 0, 0, 0, 16.0, 0.82, boardLen + 1.0),
      'counterDark',
      { uvScale: [6.0, 5.2], uvOffset: [0, -scrollWorld * 0.28], specPower: 12, specStrength: 0.08 }
    );
    // Brass board edge rails
    for (const side of [-1, 1]) {
      this._drawMesh(
        this.meshes.box,
        mat4TRS(side * (BOARD_HALF_W + 0.05), -0.03, boardZ, 0, 0, 0, 0.09, 0.22, boardLen),
        'counterDark',
        { tint: [0.55, 0.38, 0.24], specPower: 28, specStrength: 0.22 }
      );
    }

    // 1b. Physical 3D Distance Ruler Lines & 50cm Golden Threshold Bars rushing under the tofu!
    for (let cm = 10; cm <= TOTAL_DISTANCE_CM; cm += 10) {
      const mz = -(cm - sim.distanceTraveled) * 0.055;
      if (mz < -10.5 || mz > 2.6) continue;
      const isMajor = cm % 50 === 0;
      if (isMajor) {
        this._drawMesh(
          this.meshes.box,
          mat4TRS(0, 0.004, mz, 0, 0, 0, BOARD_HALF_W * 1.96, 0.008, 0.055),
          'white',
          {
            tint: [0.96, 0.78, 0.42],
            emissive: cm === 250 ? [0.65, 0.18, 0.10] : [0.32, 0.22, 0.08],
            specPower: 42,
            specStrength: 0.35,
          }
        );
      } else {
        for (const side of [-1, 1]) {
          this._drawMesh(
            this.meshes.box,
            mat4TRS(side * (BOARD_HALF_W - 0.14), 0.004, mz, 0, 0, 0, 0.22, 0.006, 0.024),
            'counterDark',
            { tint: [0.48, 0.32, 0.18], specPower: 18, specStrength: 0.12 }
          );
        }
      }
    }

    // 1c. Flanking Side-Counter Props (Sake Bottles & Ceramic Dishes) gliding past left & right!
    const propSpacing = 2.4;
    const propOffset = scrollWorld % propSpacing;
    for (let i = 0; i < 6; i += 1) {
      const pz = -9.6 + i * propSpacing + propOffset;
      if (pz < -10.2 || pz > 2.4) continue;
      const isEven = (Math.floor(scrollWorld / propSpacing) + i) % 2 === 0;
      this._drawMesh(
        isEven ? this.meshes.cyl : this.meshes.bowl,
        mat4TRS(-BOARD_HALF_W - 0.58, isEven ? 0.22 : 0.02, pz, 0, 0, 0, isEven ? 0.24 : 0.26, isEven ? 0.62 : 0.22, isEven ? 0.24 : 0.26),
        isEven ? 'sakeLabel' : 'ceramic',
        { specPower: 40, specStrength: 0.4 }
      );
      this._drawMesh(
        !isEven ? this.meshes.cyl : this.meshes.bowl,
        mat4TRS(BOARD_HALF_W + 0.58, !isEven ? 0.22 : 0.02, pz, 0, 0, 0, !isEven ? 0.24 : 0.26, !isEven ? 0.62 : 0.22, !isEven ? 0.24 : 0.26),
        !isEven ? 'sakeLabel' : 'ceramic',
        { specPower: 40, specStrength: 0.4 }
      );
    }

    // 2. Moody Izakaya Back Wall, Shelves, Sake Bottles, Ceramic Bowls, Copper Pots (full 16:9 width!)
    const wallZ = -10.8;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, 2.6, wallZ, 0, 0, 0, 26.0, 8.2, 0.3),
      'woodWall',
      { uvScale: [7.5, 2.2], specPower: 10, specStrength: 0.06 }
    );
    // Warm paper lantern glow strips overhead (5 across widescreen)
    for (const lx of [-5.2, -2.5, 0, 2.5, 5.2]) {
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(lx, 3.6, -5.8, 0, 0, 0, 0.42, 0.56, 0.42),
        'white',
        {
          tint: [1.0, 0.82, 0.52],
          emissive: sim.ultimateBlend > 0.3
            ? [0.75, 0.18, 0.12]
            : [0.65, 0.36, 0.14],
          specStrength: 0.05,
        }
      );
    }
    // Back wooden shelf (full widescreen)
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, 1.85, wallZ + 0.45, 0, 0, 0, 18.0, 0.1, 0.65),
      'counterDark',
      { uvScale: [6, 1] }
    );
    // Sake bottles on left shelf
    for (let i = 0; i < 6; i += 1) {
      const bx = -5.0 + i * 0.52;
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(bx, 2.22, wallZ + 0.48, 0, 0, 0, 0.2, 0.64, 0.2),
        'sakeLabel',
        { specPower: 42, specStrength: 0.45 }
      );
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(bx, 2.62, wallZ + 0.48, 0, 0, 0, 0.08, 0.22, 0.08),
        'ceramic',
        { tint: [0.22, 0.32, 0.22], specPower: 42, specStrength: 0.4 }
      );
    }
    // Ceramic bowls on right shelf
    for (let i = 0; i < 5; i += 1) {
      const bx = 1.65 + i * 0.62;
      this._drawMesh(
        this.meshes.bowl,
        mat4TRS(bx, 1.9, wallZ + 0.48, 0, 0, 0, 0.24, 0.26, 0.24),
        'ceramic',
        { specPower: 36, specStrength: 0.35 }
      );
    }
    // Hanging hammered copper pots
    for (const px of [-4.6, -2.4, 2.4, 4.6]) {
      this._drawMesh(
        this.meshes.cyl,
        mat4TRS(px, 3.05, -7.8, Math.PI * 0.5, 0, 0, 0.68, 0.16, 0.68),
        'copper',
        { specPower: 52, specStrength: 0.55 }
      );
    }

    // 3. Detailed 3D Chef looming closer as 300cm -> 0cm
    const chefZ = sim.state === 'victory'
      ? -2.1
      : -7.8 + progress * 5.65;
    this._renderChef(sim, chefZ);

    // 4. Player's Live Sliced 3D Tofu Block (with lively forward-sliding bob & wet trail!)
    let tofuPosX = sim.tofuX;
    let tofuPosY = 0;
    let tofuPosZ = 0;
    let tofuRx = 0;
    let tofuRz = sim.tofuTilt;
    let sx = 1.0 + sim.tofuJiggle * 0.12;
    let sy = 1.0 - sim.tofuJiggle * 0.10;
    let sz = 1.0 + sim.tofuJiggle * 0.08;

    if (sim.state === 'playing') {
      const stride = Math.sin(sim.time * 11.0);
      tofuPosY = Math.abs(stride) * 0.022;
      tofuRx = -0.055 - stride * 0.024;
      for (let tIdx = 0; tIdx < 3; tIdx += 1) {
        const tz = 0.42 + tIdx * 0.36 + ((scrollWorld * 2.2) % 0.36);
        const tw = Math.max(0.18, 0.52 * Math.sqrt(Math.max(0.1, sim.remainingPct / 100)) * (1 - tIdx * 0.16));
        this._drawMesh(
          this.meshes.box,
          mat4TRS(sim.tofuX, 0.003, tz, 0, 0, 0, tw, 0.004, 0.24),
          'white',
          { tint: [0.95, 0.96, 1.0], specPower: 64, specStrength: 0.6, alpha: 0.16 - tIdx * 0.04 }
        );
      }
    }

    if (sim.state === 'victory') {
      // Slow-mo Tofu Headbutt KO launch into Chef's forehead!
      const t = Math.min(1.0, sim.resultTimer / 0.42);
      const ease = 1 - Math.pow(1 - t, 2);
      if (sim.resultTimer <= 0.42) {
        tofuPosX = sim.tofuX * (1 - ease);
        tofuPosY = ease * 1.48 + Math.sin(t * Math.PI) * 0.55;
        tofuPosZ = -ease * 1.92;
        tofuRx = -t * Math.PI * 1.6;
      } else {
        // Rebound gently in slow-mo after smacking Chef's forehead
        const rt = Math.min(1.5, sim.resultTimer - 0.42);
        tofuPosX = rt * 0.25;
        tofuPosY = Math.max(0.18, 1.48 - rt * rt * 1.1);
        tofuPosZ = -1.92 + rt * 0.65;
        tofuRx = -Math.PI * 1.6 - rt * 2.2;
      }
    }

    const tofuMat = mat4TRS(tofuPosX, tofuPosY, tofuPosZ, tofuRx, 0, tofuRz, sx, sy, sz);
    this._drawDynamicPoly(this.tofuBuf, sim.tofuMesh, tofuMat, 'tofu', {
      tint: [1.0, 0.99, 0.96],
      specPower: 34,
      specStrength: 0.24,
    });

    // 5. Severed Tumbling 3D Tofu Chunks
    for (let i = 0; i < sim.chunks.length; i += 1) {
      const c = sim.chunks[i];
      const alpha = Math.max(0, Math.min(1, c.life / 0.45));
      const cMat = mat4TRS(c.x, c.y, c.z, c.rx, c.ry, c.rz, 1, 1, 1);
      this._drawDynamicPoly(this.chunkBuf, c.mesh, cMat, 'tofu', {
        tint: [0.98, 0.96, 0.92],
        specPower: 28,
        specStrength: 0.2,
        alpha,
      });
    }

    // 6. 3D Wireframe Checkerboard Dicing Cage (Phase 3: 100-150cm)
    if (sim.diceCageAlpha > 0.02) {
      this._renderDiceCage(sim);
    }

    // 7. Dynamic Telegraph Beams & Cutting Plane Previews
    for (let i = 0; i < sim.activeSlashes.length; i += 1) {
      this._renderTelegraph(sim, sim.activeSlashes[i]);
    }

    // 8. Bright White-Orange Slash Arcs
    for (let i = 0; i < sim.slashArcs.length; i += 1) {
      this._renderSlashArc(sim.slashArcs[i]);
    }

    // 9. Crumb / Spark / Impact Particles
    this._renderParticles(sim);
  }

  _renderChef(sim, chefZ) {
    const mode = sim.difficulty;
    const coatTint =
      mode === 'hard' ? [0.16, 0.24, 0.44] :
      mode === 'extreme' ? [0.14, 0.14, 0.17] :
      [0.96, 0.94, 0.90];
    const bandTint =
      mode === 'hard' ? [0.22, 0.56, 0.92] :
      mode === 'extreme' ? [0.85, 0.14, 0.12] :
      [0.92, 0.90, 0.86];

    const koAngle = sim.state === 'victory' && sim.koImpactPlayed
      ? Math.min(1.15, (sim.resultTimer - 0.42) * 2.6)
      : 0;
    const bob = Math.sin(sim.time * 3.2) * 0.03;

    // Torso
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, 0.88 + bob, chefZ - koAngle * 0.35, -koAngle * 0.55, 0, 0, 1.02, 1.15, 0.56),
      'chefCoat',
      { tint: coatTint, specPower: 14, specStrength: 0.12 }
    );
    // Dark apron / obi sash
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, 0.45 + bob, chefZ + 0.06 - koAngle * 0.25, -koAngle * 0.35, 0, 0, 1.06, 0.32, 0.52),
      'counterDark',
      { tint: mode === 'extreme' ? [0.55, 0.08, 0.08] : [0.16, 0.14, 0.15] }
    );

    // Head
    const headY = 1.72 + bob - koAngle * 0.18;
    const headZ = chefZ - koAngle * 0.65;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, headY, headZ, -koAngle * 0.85, 0, 0, 0.54, 0.56, 0.52),
      'white',
      { tint: [0.92, 0.75, 0.62], specPower: 18, specStrength: 0.12 }
    );
    // Hachimaki headband
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, headY + 0.17, headZ, -koAngle * 0.85, 0, 0, 0.57, 0.11, 0.55),
      'chefCoat',
      { tint: bandTint }
    );
    // Eyes (glow bright anime orange/red on attack telegraph or dizzy X on KO)
    const eyeGlow = Math.max(sim.chefAnim.glint, sim.ultimateBlend * 0.85);
    const eyeEmissive = sim.koImpactPlayed
      ? [0.95, 0.85, 0.2]
      : [0.95 * eyeGlow, 0.48 * eyeGlow, 0.12 * eyeGlow];
    for (const ex of [-0.12, 0.12]) {
      this._drawMesh(
        this.meshes.box,
        mat4TRS(ex, headY + 0.03, headZ + 0.265, 0, 0, sim.koImpactPlayed ? 0.6 : 0, 0.1, 0.045, 0.03),
        'white',
        { tint: [0.1, 0.08, 0.08], emissive: eyeEmissive }
      );
    }

    // Arms & Knives
    const swing = sim.chefAnim.swingTimer > 0
      ? Math.sin((sim.chefAnim.swingTimer / 0.24) * Math.PI)
      : 0;
    const dual = sim.chefAnim.dualKnives || mode === 'extreme';

    // Right arm + primary Yanagiba chef knife
    const rSwing = sim.chefAnim.swingSide >= 0 ? swing : swing * 0.3;
    const rArmRx = -0.35 - rSwing * 1.45;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0.68, 1.15 + bob, chefZ + 0.26, rArmRx, 0, -0.18, 0.26, 0.68, 0.26),
      'chefCoat',
      { tint: coatTint }
    );
    // Primary knife blade
    const bladeEmissive = [0.22 + eyeGlow * 0.5, 0.16 + eyeGlow * 0.25, 0.1];
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0.64, 0.92 + bob - rSwing * 0.35, chefZ + 0.82, rArmRx + 0.35, 0, 0, 0.04, 0.14, 1.05),
      'white',
      { tint: [0.92, 0.95, 1.0], emissive: bladeEmissive, specPower: 64, specStrength: 0.75 }
    );

    // Left arm + secondary knife (Dual knives in Phase 3+ or Extreme)
    const lSwing = sim.chefAnim.swingSide < 0 ? swing : swing * 0.3;
    const lArmRx = -0.35 - lSwing * 1.45;
    this._drawMesh(
      this.meshes.box,
      mat4TRS(-0.68, 1.15 + bob, chefZ + 0.26, lArmRx, 0, 0.18, 0.26, 0.68, 0.26),
      'chefCoat',
      { tint: coatTint }
    );
    if (dual) {
      this._drawMesh(
        this.meshes.box,
        mat4TRS(-0.64, 0.92 + bob - lSwing * 0.35, chefZ + 0.82, lArmRx + 0.35, 0, 0, 0.04, 0.14, 1.05),
        'white',
        { tint: [0.92, 0.95, 1.0], emissive: bladeEmissive, specPower: 64, specStrength: 0.75 }
      );
    }

    // 3-BLADE (Extreme): 3rd knife clenched horizontally in Chef's mouth!
    if (mode === 'extreme') {
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0.14, headY - 0.14, headZ + 0.32, 0, 0.12, 0.06, 1.18, 0.09, 0.03),
        'white',
        { tint: [0.95, 0.97, 1.0], emissive: [0.55, 0.18, 0.12], specPower: 64, specStrength: 0.8 }
      );
    }
  }

  _renderTelegraph(sim, slash) {
    const progress = Math.max(0, Math.min(1, slash.elapsed / Math.max(0.05, slash.telegraph)));
    let vis = 0.45 + progress * 0.55;

    // Phase 4 Phantom Cuts: telegraph flashes brightly then fades to 0 before cutting!
    if (slash.phantom) {
      if (progress < 0.42) {
        vis = 0.95;
      } else {
        vis = Math.max(0, 1 - (progress - 0.42) / 0.22);
      }
    }
    if (vis <= 0.02) return;

    const pulse = 0.85 + 0.15 * Math.sin(sim.time * 28);
    const angleZ = Math.atan2(slash.ny, slash.nx);

    // Glowing white-to-orange line projected onto the hinoki board
    const lineColor = slash.iaido
      ? [0.45, 0.82, 1.0]
      : [1.0, 0.88 - progress * 0.45, 0.45 - progress * 0.35];

    this._drawMesh(
      this.meshes.box,
      mat4TRS(slash.x, 0.015, -1.6, 0, 0, 0, 0.032 + progress * 0.022, 0.01, 5.4),
      'white',
      {
        tint: lineColor,
        emissive: [lineColor[0] * 0.95 * pulse, lineColor[1] * 0.85 * pulse, lineColor[2] * 0.65],
        alpha: vis * 0.92,
      }
    );

    // Faint 3D cutting-plane preview sheet rising from the cut line
    this._drawMesh(
      this.meshes.box,
      mat4TRS(slash.x, slash.y + 0.25, -0.4, 0, 0, angleZ, 0.014, 1.35, 3.2),
      'white',
      {
        tint: lineColor,
        emissive: [lineColor[0] * 0.65, lineColor[1] * 0.45, lineColor[2] * 0.25],
        alpha: vis * (slash.iaido ? 0.32 : 0.22),
      }
    );
  }

  _renderSlashArc(arc) {
    const t = Math.max(0, Math.min(1, arc.life / arc.maxLife));
    const angleZ = Math.atan2(arc.ny, arc.nx);
    const col = arc.ultimate ? [1.0, 0.32, 0.22] : [1.0, 0.82, 0.48];
    this._drawMesh(
      this.meshes.box,
      mat4TRS(arc.x, arc.y + 0.22, 0, 0, 0, angleZ, 0.045 * t + 0.012, 1.9, 3.8),
      'white',
      {
        tint: [1, 1, 1],
        emissive: [col[0] * 1.4, col[1] * 1.1, col[2] * 0.9],
        alpha: t * 0.9,
      }
    );
  }

  _renderDiceCage(sim) {
    const a = sim.diceCageAlpha * (0.45 + 0.15 * Math.sin(sim.diceCagePhase * 3.0));
    const col = [1.0, 0.56, 0.22];
    // Vertical grid ribs framing the cutting board
    for (let i = -3; i <= 3; i += 1) {
      const gx = i * 0.48;
      this._drawMesh(
        this.meshes.box,
        mat4TRS(gx, 0.45, -1.0, 0, 0, 0, 0.012, 0.95, 4.2),
        'white',
        { tint: col, emissive: [0.85, 0.38, 0.12], alpha: a * 0.42 }
      );
    }
    // Horizontal crossbars
    for (let j = 0; j < 4; j += 1) {
      const gy = 0.18 + j * 0.24;
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0, gy, -0.5, 0, 0, 0, BOARD_HALF_W * 2, 0.014, 0.014),
        'white',
        { tint: col, emissive: [0.9, 0.42, 0.14], alpha: a * 0.65 }
      );
    }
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
          alpha: isSteam ? a * 0.14 : a * 0.92,
        }
      );
    }
  }

  /** Live 3D Steaming Miso Soup Bowl Scene rendered on Defeat (<10% tofu remaining) */
  _renderMisoSoupScene(sim, aspect) {
    const gl = this.gl;
    const t = sim.resultTimer;
    const orbit = t * 0.38;
    const camPos = [Math.sin(orbit) * 2.75, 2.35, Math.cos(orbit) * 2.75];
    const lookAt = [0, 0.25, 0];

    const proj = mat4Perspective((46 * Math.PI) / 180, aspect, 0.1, 30.0);
    const view = mat4LookAt(camPos, lookAt, [0, 1, 0]);
    gl.uniformMatrix4fv(this.locs.uViewProj, false, mat4Mul(proj, view));
    gl.uniform3f(this.locs.uCamPos, camPos[0], camPos[1], camPos[2]);

    // Hinoki tray beneath the miso bowl (extra wide for 16:9 widescreen)
    this._drawMesh(
      this.meshes.box,
      mat4TRS(0, -0.08, 0, 0, 0, 0, 8.8, 0.16, 8.8),
      'hinoki',
      { uvScale: [3.2, 3.2], specPower: 30, specStrength: 0.25 }
    );

    // Dark lacquer / stoneware Miso Soup Bowl
    this._drawMesh(
      this.meshes.bowl,
      mat4TRS(0, 0.0, 0, 0, 0, 0, 1.05, 1.1, 1.05),
      'ceramic',
      { specPower: 48, specStrength: 0.45 }
    );

    // Swirling golden-amber Miso Broth surface
    this._drawMesh(
      this.meshes.cyl,
      mat4TRS(0, 0.46, 0, 0, t * 0.18, 0, 1.82, 0.04, 1.82),
      'misoSoup',
      { specPower: 40, specStrength: 0.35 }
    );

    // Floating diced tofu cubes bobbing in the broth
    for (let i = 0; i < sim.misoCubes.length; i += 1) {
      const c = sim.misoCubes[i];
      const bob = Math.sin(t * 2.4 + c.phase) * 0.025;
      this._drawMesh(
        this.meshes.box,
        mat4TRS(c.x, 0.48 + bob, c.z, bob * 3, c.rot + t * 0.25, bob * 2, c.size, c.size, c.size),
        'tofu',
        { tint: [1.0, 0.98, 0.93], specPower: 28, specStrength: 0.2 }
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

    // Wooden chopsticks resting across the rim of the bowl
    for (const offset of [-0.06, 0.06]) {
      this._drawMesh(
        this.meshes.box,
        mat4TRS(0.1, 0.66, 0.62 + offset, 0, 0.16, 0, 2.25, 0.032, 0.032),
        'hinoki',
        { tint: [0.78, 0.56, 0.34] }
      );
    }

    // Rising steam particles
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
