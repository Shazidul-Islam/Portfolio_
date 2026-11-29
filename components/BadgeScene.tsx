"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { site, withBase } from "@/data/site";
import { useView, type View } from "@/lib/hooks";

// World units. The badge hangs from a pivot just above the top edge of the canvas.
const CARD_W = 2.2;
const CARD_H = 3.1;
const DEPTH = 0.05;
const PIVOT_Y = 2.95;
const STRAP_LEN = PIVOT_Y - CARD_H / 2;
const TEX_W = 880; // 400px per world unit, so text stays sharp
const TEX_H = 1240;

function roundedRectShape(w: number, h: number, r: number) {
  const x = -w / 2;
  const y = -h / 2;
  const s = new THREE.Shape();
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

// ---------- Card artwork, drawn with the page's own colors and fonts ----------

function readPalette() {
  const cs = getComputedStyle(document.documentElement);
  const g = (name: string) => cs.getPropertyValue(name).trim();
  return {
    surface: g("--surface"),
    bg: g("--bg"),
    line: g("--line"),
    fg: g("--fg"),
    muted: g("--muted"),
    accent: g("--accent"),
    accentFg: g("--accent-fg"),
    display: g("--display"),
    mono: g("--font-geist-mono"),
  };
}
type Palette = ReturnType<typeof readPalette>;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawFront(p: Palette, view: View, photo: HTMLImageElement | null) {
  const c = document.createElement("canvas");
  c.width = TEX_W;
  c.height = TEX_H;
  const ctx = c.getContext("2d")!;
  const isSource = view === "source";
  const R = 56;

  // card body + border
  roundRectPath(ctx, 0, 0, TEX_W, TEX_H, R);
  ctx.fillStyle = p.surface;
  ctx.fill();
  ctx.save();
  roundRectPath(ctx, 0, 0, TEX_W, TEX_H, R);
  ctx.clip();

  // header strip
  ctx.fillStyle = p.fg;
  ctx.font = `600 26px ${p.mono}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText(isSource ? "DEV.PASS" : "PRESS PASS", 44, 52);
  ctx.fillStyle = p.accent;
  ctx.textAlign = "right";
  ctx.fillText(`No. ${new Date().getFullYear()}`, TEX_W - 44, 52);
  ctx.fillStyle = p.fg;
  ctx.fillRect(0, 100, TEX_W, 6);

  // photo (or monogram if the photo is missing)
  const px = 36;
  const py = 134;
  const pw = TEX_W - 72;
  const ph = 640;
  ctx.save();
  roundRectPath(ctx, px, py, pw, ph, 28);
  ctx.clip();
  if (photo) {
    // zoomed "object-fit: cover" centred on the face, so it reads at badge size
    const zoom = 1.4;
    const scale = Math.max(pw / photo.width, ph / photo.height) * zoom;
    const sw = pw / scale;
    const sh = ph / scale;
    const sx = Math.max(0, Math.min(photo.width - sw, photo.width * 0.5 - sw / 2));
    const sy = Math.max(0, Math.min(photo.height - sh, photo.height * 0.38 - sh * 0.35));
    ctx.drawImage(photo, sx, sy, sw, sh, px, py, pw, ph);
  } else {
    ctx.fillStyle = p.bg;
    ctx.fillRect(px, py, pw, ph);
    ctx.fillStyle = p.fg;
    ctx.font = `400 360px ${p.display}`;
    ctx.textAlign = "center";
    ctx.fillText(site.initials, TEX_W / 2, py + ph / 2);
  }
  ctx.restore();
  ctx.lineWidth = 6;
  ctx.strokeStyle = p.fg;
  roundRectPath(ctx, px, py, pw, ph, 28);
  ctx.stroke();

  // name
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  const nameSize = isSource ? 64 : 92;
  ctx.fillStyle = p.fg;
  ctx.font = `400 ${nameSize}px ${p.display}`;
  ctx.fillText("Shazidul Islam", 44, 866);
  ctx.fillStyle = p.accent;
  ctx.font = `${isSource ? "500" : "italic 400"} ${nameSize}px ${p.display}`;
  ctx.fillText("Dipon", 44, 866 + nameSize * 0.95);

  // role + status
  ctx.fillStyle = p.muted;
  ctx.font = `400 27px ${p.mono}`;
  ctx.fillText("CSE undergraduate · AIUB", 44, 1040);
  ctx.fillStyle = p.accent;
  ctx.beginPath();
  ctx.arc(54, 1084, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = p.fg;
  ctx.fillText(site.status.toLowerCase(), 76, 1092);

  // decorative barcode (deterministic from the name)
  ctx.fillStyle = p.fg;
  let x = 44;
  const seed = site.name;
  for (let i = 0; x < TEX_W - 44; i++) {
    const w = 3 + (seed.charCodeAt(i % seed.length) % 4) * 3;
    ctx.fillRect(x, 1150, w, 56);
    x += w + 3 + ((i * 7) % 3) * 3;
  }
  ctx.restore();

  // outer border
  ctx.lineWidth = 10;
  ctx.strokeStyle = p.fg;
  roundRectPath(ctx, 5, 5, TEX_W - 10, TEX_H - 10, R - 4);
  ctx.stroke();
  return c;
}

function drawBack(p: Palette) {
  const c = document.createElement("canvas");
  c.width = TEX_W;
  c.height = TEX_H;
  const ctx = c.getContext("2d")!;
  roundRectPath(ctx, 0, 0, TEX_W, TEX_H, 56);
  ctx.fillStyle = p.accent;
  ctx.fill();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = p.accentFg;
  ctx.font = `400 420px ${p.display}`;
  ctx.fillText(site.initials, TEX_W / 2, TEX_H / 2 - 60);
  ctx.font = `600 30px ${p.mono}`;
  ctx.fillText(site.links.github.replace("https://", ""), TEX_W / 2, TEX_H - 190);
  ctx.font = `400 26px ${p.mono}`;
  ctx.fillText(site.url.replace("https://", ""), TEX_W / 2, TEX_H - 140);
  ctx.lineWidth = 10;
  ctx.strokeStyle = p.fg;
  roundRectPath(ctx, 5, 5, TEX_W - 10, TEX_H - 10, 52);
  ctx.stroke();
  return c;
}

interface Textures {
  front: THREE.CanvasTexture;
  back: THREE.CanvasTexture;
  strap: string;
  ink: string;
}

async function buildTextures(view: View): Promise<Textures> {
  const p = readPalette();
  try {
    // make sure the webfonts are ready before we paint text onto the card
    await Promise.all([
      document.fonts.load(`80px ${p.display}`),
      document.fonts.load(`italic 80px ${p.display}`),
      document.fonts.load(`26px ${p.mono}`),
    ]);
    await document.fonts.ready;
  } catch {
    /* fall back to whatever font is available */
  }
  const photo = site.photo
    ? await loadImage(withBase(site.photo)).catch(() => null)
    : null;

  const make = (canvas: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  return {
    front: make(drawFront(p, view, photo)),
    back: make(drawBack(p)),
    strap: p.accent,
    ink: p.fg,
  };
}

function setCursor(el: HTMLElement, cursor: string) {
  el.style.cursor = cursor;
}

// ---------- The hanging badge: a damped pendulum you can grab and fling ----------

function Badge({ tex }: { tex: Textures }) {
  const pivot = useRef<THREE.Group>(null);
  const card = useRef<THREE.Group>(null);
  const gl = useThree((s) => s.gl);
  const sim = useRef({ z: 0, vz: 0, y: 0, vy: 0, drag: false });

  const body = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedRectShape(CARD_W, CARD_H, 0.14), {
      depth: DEPTH,
      bevelEnabled: false,
    });
    g.translate(0, 0, -DEPTH / 2);
    return g;
  }, []);
  useEffect(() => () => body.dispose(), [body]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const s = sim.current;
    const t = state.clock.elapsedTime;

    // swing around the pivot (z): gentle idle sway, or follow the pointer while grabbed
    let target = Math.sin(t * 0.9) * 0.035;
    let k = 16;
    let damp = 1.5;
    if (s.drag) {
      target = THREE.MathUtils.clamp(state.pointer.x * 0.4, -0.4, 0.4);
      k = 60;
      damp = 9;
    }
    s.vz += (-k * (s.z - target) - damp * s.vz) * dt;
    s.z += s.vz * dt;

    // spin around the card's own vertical axis (y), settling back to facing front
    const home = Math.round(s.y / (Math.PI * 2)) * Math.PI * 2;
    const lean = s.drag ? 0 : state.pointer.x * 0.12;
    s.vy += (-7 * (s.y - home - lean) - 2.4 * s.vy) * dt;
    s.y += s.vy * dt;

    if (pivot.current) {
      pivot.current.rotation.z = s.z;
      pivot.current.rotation.x = -state.pointer.y * 0.06;
    }
    if (card.current) card.current.rotation.y = s.y;
  });

  const grab = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    (e.target as unknown as Element).setPointerCapture?.(e.pointerId);
    sim.current.drag = true;
    setCursor(gl.domElement, "grabbing");
  };
  const release = () => {
    sim.current.drag = false;
    setCursor(gl.domElement, "grab");
  };
  const move = (e: ThreeEvent<PointerEvent>) => {
    if (!sim.current.drag) return;
    const s = sim.current;
    s.vy = THREE.MathUtils.clamp(s.vy + e.nativeEvent.movementX * 0.03, -14, 14);
  };

  return (
    <group ref={pivot} position={[0, PIVOT_Y, 0]}>
      {/* lanyard strap + a darker center stripe */}
      <mesh position={[0, -STRAP_LEN / 2, 0]}>
        <boxGeometry args={[0.3, STRAP_LEN, 0.03]} />
        <meshBasicMaterial color={tex.strap} toneMapped={false} />
      </mesh>
      <mesh position={[0, -STRAP_LEN / 2, 0.02]}>
        <boxGeometry args={[0.05, STRAP_LEN, 0.01]} />
        <meshBasicMaterial color={tex.ink} toneMapped={false} />
      </mesh>
      {/* clip */}
      <mesh position={[0, -STRAP_LEN + 0.02, 0]}>
        <boxGeometry args={[0.46, 0.2, 0.08]} />
        <meshBasicMaterial color={tex.ink} toneMapped={false} />
      </mesh>

      <group
        ref={card}
        position={[0, -(STRAP_LEN + CARD_H / 2), 0]}
        onPointerDown={grab}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerMove={move}
        onPointerOver={() => setCursor(gl.domElement, "grab")}
        onPointerOut={() => {
          if (!sim.current.drag) setCursor(gl.domElement, "");
        }}
      >
        <mesh geometry={body}>
          <meshBasicMaterial color={tex.ink} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, DEPTH / 2 + 0.002]}>
          <planeGeometry args={[CARD_W, CARD_H]} />
          <meshBasicMaterial map={tex.front} transparent toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -DEPTH / 2 - 0.002]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[CARD_W, CARD_H]} />
          <meshBasicMaterial map={tex.back} transparent toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/** The 3D canvas. `active` pauses rendering while it is scrolled out of view. */
export default function BadgeScene({ active }: { active: boolean }) {
  const view = useView();
  const [tex, setTex] = useState<Textures | null>(null);

  // (Re)paint the card whenever the view flips, so it matches the page / source colors.
  useEffect(() => {
    let cancelled = false;
    let made: THREE.CanvasTexture[] = [];
    buildTextures(view).then((t) => {
      if (cancelled) {
        t.front.dispose();
        t.back.dispose();
        return;
      }
      made = [t.front, t.back];
      setTex(t);
    });
    return () => {
      cancelled = true;
      made.forEach((m) => m.dispose());
    };
  }, [view]);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 10.5], fov: 30 }}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: "pan-y" }}
    >
      {tex && <Badge tex={tex} />}
    </Canvas>
  );
}
