"use client";

import { useEffect, useRef } from "react";

const CARD_W = 128;
const CARD_H = 42;
const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * A 3D ring of skills you can drag to spin. Let go and it snaps to the nearest skill and
 * selects it; click a skill to bring it to the front. It's a visual twin of the chip list
 * below (which stays the keyboard/screen-reader way in), so the ring itself is aria-hidden.
 */
export default function SkillRing({
  names,
  picked,
  onPick,
}: {
  names: string[];
  picked: string;
  onPick: (name: string) => void;
}) {
  const n = names.length;
  const step = 360 / n;
  const radius = Math.round((n * (CARD_W + 14)) / (2 * Math.PI));

  const stage = useRef<HTMLDivElement>(null);
  const ringEl = useRef<HTMLDivElement>(null);
  const itemEls = useRef<(HTMLButtonElement | null)[]>([]);
  const readout = useRef<HTMLSpanElement>(null);

  const s = useRef({
    angle: 0,
    vel: 0,
    target: null as number | null,
    dragging: false,
    auto: true,
    moved: 0,
    lastX: 0,
    visible: true,
    reduce: false,
  });
  const pickedRef = useRef(picked);
  const onPickRef = useRef(onPick);
  useEffect(() => {
    onPickRef.current = onPick;
  });

  // angle that puts skill i at the front, taking the shortest way round
  const angleFor = (i: number, from: number) =>
    -i * step + 360 * Math.round((from + i * step) / 360);
  const nearest = (a: number) => mod(Math.round(-a / step), n);

  // Bring the ring to a skill chosen elsewhere (the chip list).
  useEffect(() => {
    pickedRef.current = picked;
    const i = names.indexOf(picked);
    const st = s.current;
    if (i < 0 || st.dragging || nearest(st.angle) === i) return;
    st.auto = false;
    st.vel = 0;
    st.target = angleFor(i, st.angle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked]);

  useEffect(() => {
    const st = s.current;
    st.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (st.reduce) st.auto = false;
    const i0 = Math.max(0, names.indexOf(pickedRef.current));
    st.angle = -i0 * step;

    const paint = () => {
      if (ringEl.current)
        ringEl.current.style.transform = `translateZ(${-radius}px) rotateX(-9deg) rotateY(${st.angle}deg)`;
      itemEls.current.forEach((el, i) => {
        if (!el) return;
        const f = (Math.cos(((st.angle + i * step) * Math.PI) / 180) + 1) / 2; // 1 = front
        el.style.opacity = String(0.16 + 0.84 * Math.pow(f, 1.6));
        el.style.pointerEvents = f > 0.55 ? "auto" : "none";
        el.dataset.front = String(i === nearest(st.angle));
      });
      if (readout.current) {
        const deg = String(Math.round(mod(-st.angle, 360))).padStart(3, "0");
        readout.current.textContent = `${deg}° · ${names[nearest(st.angle)]}`;
      }
    };

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!st.visible || document.hidden) return;
      if (!st.dragging) {
        if (st.target !== null) {
          const d = st.target - st.angle;
          if (st.reduce || Math.abs(d) < 0.15) {
            st.angle = st.target;
            st.target = null;
          } else st.angle += d * 0.14;
        } else if (st.auto) {
          st.angle -= 0.12;
        } else if (Math.abs(st.vel) > 0.05) {
          st.angle += st.vel;
          st.vel *= 0.94;
        } else if (st.vel !== 0) {
          st.vel = 0;
          const i = nearest(st.angle);
          st.target = angleFor(i, st.angle);
          onPickRef.current(names[i]);
        }
      }
      paint();
    };
    paint();
    raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver(([e]) => (st.visible = e.isIntersecting));
    if (stage.current) io.observe(stage.current);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  const down = (e: React.PointerEvent) => {
    const st = s.current;
    st.dragging = true;
    st.auto = false;
    st.target = null;
    st.vel = 0;
    st.moved = 0;
    st.lastX = e.clientX;
    stage.current?.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const st = s.current;
    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    st.lastX = e.clientX;
    st.moved += Math.abs(dx);
    st.angle += dx * 0.32;
    st.vel = dx * 0.32;
  };
  const up = () => {
    const st = s.current;
    if (!st.dragging) return;
    st.dragging = false;
    if (st.moved >= 5) {
      // a real drag: coast, then snap and select (handled in the tick)
      if (Math.abs(st.vel) <= 0.05) st.vel = 0.06 * Math.sign(st.vel || 1);
    } else st.vel = 0;
  };

  const clickItem = (i: number) => {
    const st = s.current;
    if (st.moved >= 5) return;
    st.auto = false;
    st.target = angleFor(i, st.angle);
    onPick(names[i]);
  };

  return (
    <div
      ref={stage}
      aria-hidden
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      className="border-line bg-surface/60 relative h-[210px] cursor-grab touch-pan-y overflow-hidden rounded-2xl border select-none active:cursor-grabbing sm:h-[230px]"
      style={{ perspective: "1100px" }}
    >
      <p className="text-muted absolute top-3 left-4 z-10 font-mono text-[11px]">
        drag to spin · release to select
      </p>
      <p className="text-accent absolute top-3 right-4 z-10 font-mono text-[11px]">
        <span ref={readout}>000°</span>
      </p>

      <div
        ref={ringEl}
        className="absolute top-[calc(50%-48px)] left-1/2 h-0 w-0"
        style={{ transformStyle: "preserve-3d" }}
      >
        {names.map((name, i) => (
          <button
            key={name}
            ref={(el) => {
              itemEls.current[i] = el;
            }}
            type="button"
            tabIndex={-1}
            onClick={() => clickItem(i)}
            data-front="false"
            className="border-line bg-surface hover:border-accent data-[front=true]:border-accent data-[front=true]:bg-accent data-[front=true]:text-accent-fg absolute flex items-center justify-center rounded-full border font-mono text-sm shadow-sm transition-colors"
            style={{
              backfaceVisibility: "hidden",
              width: CARD_W,
              height: CARD_H,
              left: -CARD_W / 2,
              top: -CARD_H / 2,
              transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
            }}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
