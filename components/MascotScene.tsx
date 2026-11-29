"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useView } from "@/lib/hooks";

// Cartoon palette (a dark kurta, like the portrait).
const SKIN = "#b98259";
const HAIR = "#17130f";
const KURTA = "#26253a";
const BUTTON = "#ece6d6";
const EYE = "#15110f";
const BLUSH = "#d9795a";

const clamp = THREE.MathUtils.clamp;
const damp = THREE.MathUtils.damp;

/** Little half-length cartoon of me: breathes, blinks, looks at the cursor, waves when poked. */
function Character({ signal, onPoke }: { signal: number; onPoke: () => void }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);
  const eyes = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);

  const look = useRef({ x: 0, y: 0 }); // cursor, -1..1 across the whole window
  const wave = useRef(0); // seconds of waving left
  const bounce = useRef(0);
  const lastSignal = useRef(0);

  // Follow the cursor anywhere on the page, not just over the canvas.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      look.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      look.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const t = state.clock.elapsedTime;

    // a new poke (or the first greeting) starts a wave
    if (signal !== lastSignal.current) {
      lastSignal.current = signal;
      wave.current = 2.4;
      bounce.current = 1;
    }
    wave.current = Math.max(0, wave.current - dt);
    bounce.current = Math.max(0, bounce.current - dt * 2.5);

    // breathing + a little hop when poked
    const breath = Math.sin(t * 1.7);
    const hop = Math.sin(bounce.current * Math.PI) * 0.09;
    if (root.current) root.current.position.y = -0.1 + hop;
    if (body.current) body.current.scale.y = 1 + breath * 0.012;

    // head turns toward the cursor
    if (head.current) {
      head.current.rotation.y = damp(
        head.current.rotation.y,
        look.current.x * 0.55,
        6,
        dt,
      );
      head.current.rotation.x = damp(
        head.current.rotation.x,
        look.current.y * 0.28,
        6,
        dt,
      );
      head.current.rotation.z = damp(
        head.current.rotation.z,
        -look.current.x * 0.06,
        6,
        dt,
      );
      head.current.position.y = 0.5 + breath * 0.01;
    }
    if (root.current)
      root.current.rotation.y = damp(
        root.current.rotation.y,
        look.current.x * 0.18,
        4,
        dt,
      );

    // blink every ~3.4s
    if (eyes.current) {
      const phase = t % 3.4;
      eyes.current.scale.y = phase > 3.28 ? 0.12 : 1;
    }

    // right arm: hangs relaxed, or raises and waves
    if (armR.current) {
      const waving = wave.current > 0;
      const target = waving ? 2.55 + Math.sin(t * 10) * 0.32 : 0.14 + breath * 0.01;
      armR.current.rotation.z = damp(
        armR.current.rotation.z,
        target,
        waving ? 10 : 5,
        dt,
      );
    }
    if (armL.current) armL.current.rotation.z = -0.14 - breath * 0.01;
  });

  return (
    <group
      ref={root}
      position={[0, -0.1, 0]}
      onClick={onPoke}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      {/* body (a dark kurta) */}
      <mesh ref={body} position={[0, -0.62, 0]} scale={[1.12, 1, 0.8]}>
        <capsuleGeometry args={[0.46, 0.5, 10, 28]} />
        <meshStandardMaterial color={KURTA} roughness={0.75} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, -0.36 - i * 0.15, 0.378]}>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshStandardMaterial color={BUTTON} roughness={0.4} />
        </mesh>
      ))}

      {/* neck */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[0.14, 0.16, 0.24, 24]} />
        <meshStandardMaterial color={SKIN} roughness={0.8} />
      </mesh>

      {/* arms: pivot at the shoulder, hang down */}
      <group ref={armR} position={[0.58, -0.36, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <capsuleGeometry args={[0.105, 0.42, 8, 16]} />
          <meshStandardMaterial color={KURTA} roughness={0.75} />
        </mesh>
        <mesh position={[0, -0.66, 0]}>
          <sphereGeometry args={[0.11, 24, 24]} />
          <meshStandardMaterial color={SKIN} roughness={0.8} />
        </mesh>
      </group>
      <group ref={armL} position={[-0.58, -0.36, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <capsuleGeometry args={[0.105, 0.42, 8, 16]} />
          <meshStandardMaterial color={KURTA} roughness={0.75} />
        </mesh>
        <mesh position={[0, -0.66, 0]}>
          <sphereGeometry args={[0.11, 24, 24]} />
          <meshStandardMaterial color={SKIN} roughness={0.8} />
        </mesh>
      </group>

      {/* head */}
      <group ref={head} position={[0, 0.5, 0]}>
        <mesh scale={[1, 1.06, 0.98]}>
          <sphereGeometry args={[0.5, 48, 48]} />
          <meshStandardMaterial color={SKIN} roughness={0.8} />
        </mesh>
        {/* hair: a cap tilted back so the forehead shows, plus a small front tuft */}
        <mesh position={[0, 0.05, -0.03]} rotation={[-0.32, 0, 0]}>
          <sphereGeometry args={[0.525, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={HAIR} roughness={0.9} />
        </mesh>
        <mesh position={[0.02, 0.5, 0.2]} scale={[1.5, 0.7, 1]}>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial color={HAIR} roughness={0.9} />
        </mesh>
        {/* ears */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.5, -0.02, 0]} scale={[0.6, 1, 0.8]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color={SKIN} roughness={0.8} />
          </mesh>
        ))}
        {/* eyes (blink by squashing the group), brows, cheeks, nose, smile */}
        <group ref={eyes} position={[0, 0.03, 0]}>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.18, 0, 0.455]}>
              <sphereGeometry args={[0.058, 20, 20]} />
              <meshStandardMaterial color={EYE} roughness={0.3} />
            </mesh>
          ))}
        </group>
        {[-1, 1].map((s) => (
          <mesh
            key={s}
            position={[s * 0.18, 0.15, 0.45]}
            rotation={[0, 0, Math.PI / 2 + s * 0.12]}
          >
            <capsuleGeometry args={[0.014, 0.1, 6, 12]} />
            <meshStandardMaterial color={HAIR} roughness={0.9} />
          </mesh>
        ))}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.3, -0.1, 0.39]} scale={[1, 0.6, 0.3]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial
              color={BLUSH}
              roughness={0.9}
              transparent
              opacity={0.55}
            />
          </mesh>
        ))}
        <mesh position={[0, -0.04, 0.49]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color={SKIN} roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.12, 0.472]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.1, 0.014, 10, 32, Math.PI]} />
          <meshStandardMaterial color={EYE} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

/** The canvas. `active` pauses rendering when scrolled out of view; `signal` triggers a wave. */
export default function MascotScene({
  active,
  signal,
  onPoke,
}: {
  active: boolean;
  signal: number;
  onPoke: () => void;
}) {
  const view = useView();
  const [accent, setAccent] = useState("#ffffff");

  // The rim light follows the accent color of the current view (vermilion / green).
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setAccent(
        getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() ||
          "#ffffff",
      );
    });
    return () => cancelAnimationFrame(id);
  }, [view]);

  return (
    <Canvas
      flat
      dpr={[1, 2]}
      camera={{ position: [0, 0.3, 5.3], fov: 30 }}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.15} />
      <directionalLight position={[2.5, 3, 4]} intensity={2.2} />
      <directionalLight
        position={[-3, 2, -3]}
        intensity={clamp(1.8, 0, 3)}
        color={accent}
      />
      <Character signal={signal} onPoke={onPoke} />
    </Canvas>
  );
}
