// Schraffur unter der Endteufe (D119): was keine Bohrung erreicht hat, ist extrapoliert und sieht nicht aus wie Boden,
// den jemand gebohrt hat. Je Einheit eine Huelle auf ihren eigenen Flaechen, schraffiert im Bild (die Striche bleiben
// bei jeder Modellgroesse lesbar), dazu eine Linie auf der Endteufenflaeche am Rand des Modells.
import * as THREE from "three";
import { zuSzene } from "./rahmen";

export interface Endteufe {
  einheiten: string[];
  x: number[];
  y: number[];
  dreiecke: [number, number, number][];
  rand: [number, number][];
  flaechen: number[][];                                    // Gelaende, dann die Unterkante je Einheit
  ende: number[];
  anteil: number;                                          // am Volumen des Modells, 0 bis 1
}

const DUENN = 0.005;

function schraffur() {
  const m = new THREE.MeshBasicMaterial({ color: 0x14171c, side: THREE.DoubleSide, transparent: true, opacity: 0.62,
    depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 });
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <clipping_planes_fragment>",
      "#include <clipping_planes_fragment>\n  if (mod(gl_FragCoord.x + gl_FragCoord.y, 11.0) > 2.6) discard;");
  };
  return m;
}

/** Gruppe mit einem Netz je Einheit (name = Name der Einheit) und der Linie "Endteufe". */
export function endteufenNetz(d: Endteufe): THREE.Group {
  const gruppe = new THREE.Group();
  gruppe.name = "Endteufe";
  const n = d.x.length;
  const v = new THREE.Vector3();
  const stoff = schraffur();
  d.einheiten.forEach((name, j) => {
    const oben = d.ende.map((z, i) => Math.min(Math.max(z, d.flaechen[j + 1][i]), d.flaechen[j][i]));
    const dick = oben.map((z, i) => z - d.flaechen[j + 1][i] > DUENN);
    if (!dick.some(Boolean)) return;
    const pos = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) {
      zuSzene(d.x[i], d.y[i], oben[i], v).toArray(pos, i * 3);
      zuSzene(d.x[i], d.y[i], d.flaechen[j + 1][i], v).toArray(pos, (n + i) * 3);
    }
    const index: number[] = [];
    for (const [a, b, c] of d.dreiecke) if (dick[a] || dick[b] || dick[c]) index.push(a, b, c, n + a, n + c, n + b);
    for (const [a, b] of d.rand) if (dick[a] || dick[b]) index.push(n + a, n + b, b, n + a, b, a);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setIndex(index);
    const netz = new THREE.Mesh(g, stoff);
    netz.name = name;
    netz.renderOrder = 5;
    gruppe.add(netz);
  });
  const linie: number[] = [];
  const unten = d.flaechen[d.flaechen.length - 1];
  for (const kante of d.rand) {
    if (kante.every((i) => d.ende[i] - unten[i] <= DUENN)) continue;
    for (const i of kante) linie.push(...zuSzene(d.x[i], d.y[i], d.ende[i], v).toArray());
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(linie, 3));
  const strich = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x14171c }));
  strich.name = "";
  strich.renderOrder = 6;
  gruppe.add(strich);
  return gruppe;
}

export function freigeben(gruppe: THREE.Group) {
  for (const o of gruppe.children as (THREE.Mesh | THREE.LineSegments)[]) {
    o.geometry.dispose();
    (o.material as THREE.Material).dispose();
  }
}
