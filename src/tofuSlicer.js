/**
 * Tofu Slasher 3D — Genuine 3D Convex Polyhedron Plane-Slicing Engine
 * Watertight convex 3D polyhedron representation with Sutherland-Hodgman polygon clipping,
 * sorted coplanar cap-face reconstruction, exact signed tetrahedron volume, and WebGL mesh builder.
 */

const EPS = 1e-5;
const DEDUP_EPS = 1e-4;
const MIN_FACE_AREA = 1e-6;
const MIN_POLY_VOL = 1e-6;

function sub3(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function add3(a, b) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function scale3(a, s) {
  return [a[0] * s, a[1] * s, a[2] * s];
}

function dot3(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function cross3(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function len3(a) {
  return Math.hypot(a[0], a[1], a[2]);
}

function norm3(a) {
  const l = len3(a);
  if (l < 1e-9) return [0, 1, 0];
  return [a[0] / l, a[1] / l, a[2] / l];
}

function distSq3(a, b) {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  const dz = a[2] - b[2];
  return dx * dx + dy * dy + dz * dz;
}

function computePolygonArea(verts) {
  if (!verts || verts.length < 3) return 0;
  const v0 = verts[0];
  let cx = 0;
  let cy = 0;
  let cz = 0;
  for (let i = 1; i < verts.length - 1; i += 1) {
    const e1 = sub3(verts[i], v0);
    const e2 = sub3(verts[i + 1], v0);
    const c = cross3(e1, e2);
    cx += c[0];
    cy += c[1];
    cz += c[2];
  }
  return 0.5 * Math.hypot(cx, cy, cz);
}

function cleanPolygon(verts) {
  if (!verts || verts.length < 3) return [];
  const out = [];
  for (let i = 0; i < verts.length; i += 1) {
    const p = verts[i];
    if (!Number.isFinite(p[0]) || !Number.isFinite(p[1]) || !Number.isFinite(p[2])) continue;
    const prev = out.length > 0 ? out[out.length - 1] : null;
    if (!prev || distSq3(p, prev) > DEDUP_EPS * DEDUP_EPS) {
      out.push([p[0], p[1], p[2]]);
    }
  }
  while (out.length > 1 && distSq3(out[0], out[out.length - 1]) <= DEDUP_EPS * DEDUP_EPS) {
    out.pop();
  }
  return out.length >= 3 ? out : [];
}

function orientFace(verts, targetNormal) {
  if (verts.length < 3) return verts;
  const v0 = verts[0];
  let nx = 0;
  let ny = 0;
  let nz = 0;
  for (let i = 1; i < verts.length - 1; i += 1) {
    const c = cross3(sub3(verts[i], v0), sub3(verts[i + 1], v0));
    nx += c[0];
    ny += c[1];
    nz += c[2];
  }
  const d = nx * targetNormal[0] + ny * targetNormal[1] + nz * targetNormal[2];
  if (d < 0) {
    return verts.slice().reverse();
  }
  return verts;
}

/**
 * Create an axis-aligned watertight convex 3D tofu box centered at (0, hy, 0)
 * so its bottom sits cleanly on y = 0 (the hinoki cutting board).
 */
export function createTofuBox(hx = 0.42, hy = 0.28, hz = 0.42) {
  const y0 = 0;
  const y1 = hy * 2;
  const faces = [
    // +Y top
    {
      verts: [[-hx, y1, hz], [hx, y1, hz], [hx, y1, -hz], [-hx, y1, -hz]],
      normal: [0, 1, 0],
      isCut: false,
    },
    // -Y bottom
    {
      verts: [[-hx, y0, -hz], [hx, y0, -hz], [hx, y0, hz], [-hx, y0, hz]],
      normal: [0, -1, 0],
      isCut: false,
    },
    // +X right
    {
      verts: [[hx, y0, hz], [hx, y0, -hz], [hx, y1, -hz], [hx, y1, hz]],
      normal: [1, 0, 0],
      isCut: false,
    },
    // -X left
    {
      verts: [[-hx, y0, -hz], [-hx, y0, hz], [-hx, y1, hz], [-hx, y1, -hz]],
      normal: [-1, 0, 0],
      isCut: false,
    },
    // +Z front (facing camera)
    {
      verts: [[-hx, y0, hz], [hx, y0, hz], [hx, y1, hz], [-hx, y1, hz]],
      normal: [0, 0, 1],
      isCut: false,
    },
    // -Z back (facing chef)
    {
      verts: [[hx, y0, -hz], [-hx, y0, -hz], [-hx, y1, -hz], [hx, y1, -hz]],
      normal: [0, 0, -1],
      isCut: false,
    },
  ];
  return { faces };
}

export function clonePoly(poly) {
  if (!poly || !Array.isArray(poly.faces)) return { faces: [] };
  return {
    faces: poly.faces.map((f) => ({
      verts: f.verts.map((v) => [v[0], v[1], v[2]]),
      normal: [f.normal[0], f.normal[1], f.normal[2]],
      isCut: Boolean(f.isCut),
    })),
  };
}

export function translatePoly(poly, dx, dy, dz) {
  if (!poly || !Array.isArray(poly.faces)) return poly;
  for (let i = 0; i < poly.faces.length; i += 1) {
    const verts = poly.faces[i].verts;
    for (let j = 0; j < verts.length; j += 1) {
      verts[j][0] += dx;
      verts[j][1] += dy;
      verts[j][2] += dz;
    }
  }
  return poly;
}

/**
 * Exact signed tetrahedron volume of a watertight outward-oriented convex polyhedron.
 */
export function computeVolume(poly) {
  if (!poly || !Array.isArray(poly.faces) || poly.faces.length < 4) return 0;
  let vol6 = 0;
  for (let i = 0; i < poly.faces.length; i += 1) {
    const verts = poly.faces[i].verts;
    if (verts.length < 3) continue;
    const v0 = verts[0];
    for (let j = 1; j < verts.length - 1; j += 1) {
      const v1 = verts[j];
      const v2 = verts[j + 1];
      vol6 += dot3(v0, cross3(v1, v2));
    }
  }
  const vol = vol6 / 6;
  return Number.isFinite(vol) ? Math.max(0, vol) : 0;
}

/**
 * Compute AABB and volume-weighted centroid of a polyhedron.
 */
export function computeBounds(poly) {
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;
  let cx = 0;
  let cy = 0;
  let cz = 0;
  let count = 0;

  if (poly && Array.isArray(poly.faces)) {
    for (let i = 0; i < poly.faces.length; i += 1) {
      const verts = poly.faces[i].verts;
      for (let j = 0; j < verts.length; j += 1) {
        const v = verts[j];
        if (v[0] < minX) minX = v[0];
        if (v[1] < minY) minY = v[1];
        if (v[2] < minZ) minZ = v[2];
        if (v[0] > maxX) maxX = v[0];
        if (v[1] > maxY) maxY = v[1];
        if (v[2] > maxZ) maxZ = v[2];
        cx += v[0];
        cy += v[1];
        cz += v[2];
        count += 1;
      }
    }
  }

  if (count === 0) {
    return {
      minX: 0, maxX: 0, minY: 0, maxY: 0, minZ: 0, maxZ: 0,
      cx: 0, cy: 0, cz: 0,
    };
  }
  return {
    minX, maxX, minY, maxY, minZ, maxZ,
    cx: cx / count,
    cy: cy / count,
    cz: cz / count,
  };
}

/**
 * Deduplicate coplanar cap points and sort them counter-clockwise around the plane normal.
 */
function buildCapPolygon(points, planeNormal) {
  const unique = [];
  const epsSq = (DEDUP_EPS * 2) * (DEDUP_EPS * 2);
  for (let i = 0; i < points.length; i += 1) {
    const p = points[i];
    if (!Number.isFinite(p[0]) || !Number.isFinite(p[1]) || !Number.isFinite(p[2])) continue;
    let found = false;
    for (let j = 0; j < unique.length; j += 1) {
      if (distSq3(p, unique[j]) <= epsSq) {
        found = true;
        break;
      }
    }
    if (!found) unique.push([p[0], p[1], p[2]]);
  }
  if (unique.length < 3) return [];

  let cx = 0;
  let cy = 0;
  let cz = 0;
  for (let i = 0; i < unique.length; i += 1) {
    cx += unique[i][0];
    cy += unique[i][1];
    cz += unique[i][2];
  }
  const center = [cx / unique.length, cy / unique.length, cz / unique.length];

  // Construct stable orthonormal basis (u, v) on the cutting plane
  const ref = Math.abs(planeNormal[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const u = norm3(cross3(ref, planeNormal));
  const v = norm3(cross3(planeNormal, u));

  const tagged = unique.map((p) => {
    const rel = sub3(p, center);
    return { p, angle: Math.atan2(dot3(rel, v), dot3(rel, u)) };
  });
  tagged.sort((a, b) => a.angle - b.angle);

  return cleanPolygon(tagged.map((t) => t.p));
}

/**
 * Slice a convex 3D polyhedron with a plane (planePoint, planeNormal).
 * Returns { sliced, posPoly, negPoly, posVolume, negVolume }.
 * - posPoly contains the region where dot(x - planePoint, planeNormal) >= 0.
 * - negPoly contains the region where dot(x - planePoint, planeNormal) <= 0.
 */
export function slicePolyhedron(poly, planePoint, planeNormal) {
  if (!poly || !Array.isArray(poly.faces) || poly.faces.length < 4) {
    return { sliced: false, posPoly: null, negPoly: null, posVolume: 0, negVolume: 0 };
  }

  const n = norm3(planeNormal);
  const p0 = planePoint;

  // Quick classification across all vertices
  let hasPos = false;
  let hasNeg = false;
  for (let i = 0; i < poly.faces.length; i += 1) {
    const verts = poly.faces[i].verts;
    for (let j = 0; j < verts.length; j += 1) {
      const d = dot3(sub3(verts[j], p0), n);
      if (d > EPS) hasPos = true;
      else if (d < -EPS) hasNeg = true;
    }
  }

  if (!hasPos || !hasNeg) {
    const vol = computeVolume(poly);
    if (hasPos && !hasNeg) {
      return { sliced: false, posPoly: poly, negPoly: null, posVolume: vol, negVolume: 0 };
    }
    return { sliced: false, posPoly: null, negPoly: poly, posVolume: 0, negVolume: vol };
  }

  const posFaces = [];
  const negFaces = [];
  const capPoints = [];

  for (let i = 0; i < poly.faces.length; i += 1) {
    const face = poly.faces[i];
    const verts = face.verts;
    const m = verts.length;
    if (m < 3) continue;

    const dists = new Array(m);
    for (let j = 0; j < m; j += 1) {
      dists[j] = dot3(sub3(verts[j], p0), n);
    }

    const posVerts = [];
    const negVerts = [];

    for (let j = 0; j < m; j += 1) {
      const curr = verts[j];
      const next = verts[(j + 1) % m];
      const dCurr = dists[j];
      const dNext = dists[(j + 1) % m];

      const currInPos = dCurr >= -EPS;
      const currInNeg = dCurr <= EPS;
      if (currInPos) posVerts.push(curr);
      if (currInNeg) negVerts.push(curr);
      if (Math.abs(dCurr) <= EPS) {
        capPoints.push(curr);
      }

      // Edge strictly crosses the plane
      if ((dCurr > EPS && dNext < -EPS) || (dCurr < -EPS && dNext > EPS)) {
        const denom = dCurr - dNext;
        const t = Math.abs(denom) > 1e-9 ? Math.max(0, Math.min(1, dCurr / denom)) : 0.5;
        const inter = [
          curr[0] + (next[0] - curr[0]) * t,
          curr[1] + (next[1] - curr[1]) * t,
          curr[2] + (next[2] - curr[2]) * t,
        ];
        posVerts.push(inter);
        negVerts.push(inter);
        capPoints.push(inter);
      }
    }

    const cleanPos = cleanPolygon(posVerts);
    if (cleanPos.length >= 3 && computePolygonArea(cleanPos) > MIN_FACE_AREA) {
      posFaces.push({
        verts: orientFace(cleanPos, face.normal),
        normal: [face.normal[0], face.normal[1], face.normal[2]],
        isCut: face.isCut,
      });
    }

    const cleanNeg = cleanPolygon(negVerts);
    if (cleanNeg.length >= 3 && computePolygonArea(cleanNeg) > MIN_FACE_AREA) {
      negFaces.push({
        verts: orientFace(cleanNeg, face.normal),
        normal: [face.normal[0], face.normal[1], face.normal[2]],
        isCut: face.isCut,
      });
    }
  }

  // Reconstruct coplanar cap faces for both halves
  const capVerts = buildCapPolygon(capPoints, n);
  if (capVerts.length >= 3 && computePolygonArea(capVerts) > MIN_FACE_AREA) {
    const negNormal = [n[0], n[1], n[2]];
    const posNormal = [-n[0], -n[1], -n[2]];

    posFaces.push({
      verts: orientFace(capVerts.map((v) => [v[0], v[1], v[2]]), posNormal),
      normal: posNormal,
      isCut: true,
    });
    negFaces.push({
      verts: orientFace(capVerts.map((v) => [v[0], v[1], v[2]]), negNormal),
      normal: negNormal,
      isCut: true,
    });
  }

  const posPoly = posFaces.length >= 4 ? { faces: posFaces } : null;
  const negPoly = negFaces.length >= 4 ? { faces: negFaces } : null;
  const posVolume = posPoly ? computeVolume(posPoly) : 0;
  const negVolume = negPoly ? computeVolume(negPoly) : 0;

  if (posVolume <= MIN_POLY_VOL || negVolume <= MIN_POLY_VOL) {
    const origVol = computeVolume(poly);
    if (posVolume >= negVolume) {
      return { sliced: false, posPoly: poly, negPoly: null, posVolume: origVol, negVolume: 0 };
    }
    return { sliced: false, posPoly: null, negPoly: poly, posVolume: 0, negVolume: origVol };
  }

  return {
    sliced: true,
    posPoly,
    negPoly,
    posVolume,
    negVolume,
  };
}

/**
 * Convert a convex polyhedron into interleaved WebGL triangle vertex data:
 * stride = 9 floats per vertex: [px, py, pz, nx, ny, nz, u, v, cutFlag]
 * cutFlag = 0.0 for outer skin, 1.0 for freshly sliced glossy interior.
 */
export function polyToMeshData(poly) {
  if (!poly || !Array.isArray(poly.faces)) {
    return { vertices: new Float32Array(0), vertexCount: 0 };
  }

  let triCount = 0;
  for (let i = 0; i < poly.faces.length; i += 1) {
    const n = poly.faces[i].verts.length;
    if (n >= 3) triCount += n - 2;
  }

  const out = new Float32Array(triCount * 3 * 9);
  let ptr = 0;

  for (let i = 0; i < poly.faces.length; i += 1) {
    const face = poly.faces[i];
    const verts = face.verts;
    if (verts.length < 3) continue;

    const normal = norm3(face.normal);
    const ref = Math.abs(normal[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    const uAxis = norm3(cross3(ref, normal));
    const vAxis = norm3(cross3(normal, uAxis));
    const cutFlag = face.isCut ? 1.0 : 0.0;

    const v0 = verts[0];
    const u0 = dot3(v0, uAxis) * 1.4 + 0.5;
    const w0 = dot3(v0, vAxis) * 1.4 + 0.5;

    for (let j = 1; j < verts.length - 1; j += 1) {
      const v1 = verts[j];
      const v2 = verts[j + 1];

      const u1 = dot3(v1, uAxis) * 1.4 + 0.5;
      const w1 = dot3(v1, vAxis) * 1.4 + 0.5;
      const u2 = dot3(v2, uAxis) * 1.4 + 0.5;
      const w2 = dot3(v2, vAxis) * 1.4 + 0.5;

      // Vertex 0
      out[ptr++] = v0[0]; out[ptr++] = v0[1]; out[ptr++] = v0[2];
      out[ptr++] = normal[0]; out[ptr++] = normal[1]; out[ptr++] = normal[2];
      out[ptr++] = u0; out[ptr++] = w0; out[ptr++] = cutFlag;
      // Vertex 1
      out[ptr++] = v1[0]; out[ptr++] = v1[1]; out[ptr++] = v1[2];
      out[ptr++] = normal[0]; out[ptr++] = normal[1]; out[ptr++] = normal[2];
      out[ptr++] = u1; out[ptr++] = w1; out[ptr++] = cutFlag;
      // Vertex 2
      out[ptr++] = v2[0]; out[ptr++] = v2[1]; out[ptr++] = v2[2];
      out[ptr++] = normal[0]; out[ptr++] = normal[1]; out[ptr++] = normal[2];
      out[ptr++] = u2; out[ptr++] = w2; out[ptr++] = cutFlag;
    }
  }

  return {
    vertices: out,
    vertexCount: ptr / 9,
  };
}
