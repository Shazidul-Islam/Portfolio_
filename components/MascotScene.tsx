"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useView } from "@/lib/hooks";

// Cartoon palette (a dark kurta, like the portrait).
const SKIN = "#e3a57c";
const HAIR = "#14110f";
const KURTA = "#2a2838";
const EYE = "#120e0c";
const IRIS = "#5a3520";
const BLUSH = "#e07f66";

// Module-level so the react-hooks lint rule does not treat it as mutating hook output.
function setCursor(c: string) {
  document.body.style.cursor = c;
}

const clamp = THREE.MathUtils.clamp;
const damp = THREE.MathUtils.damp;

function Sleeve() {
  return (
    <>
      <mesh position={[0, -0.3, 0]}>
        <capsuleGeometry args={[0.125, 0.36, 8, 16]} />
        <meshStandardMaterial color={KURTA} roughness={0.75} />
      </mesh>
      {/* rolled cuff */}
      <mesh position={[0, -0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.13, 0.04, 12, 28]} />
        <meshStandardMaterial color={KURTA} roughness={0.8} />
      </mesh>
      <mesh position={[0, -0.7, 0]} scale={[1, 1.1, 0.9]}>
        <sphereGeometry args={[0.115, 24, 24]} />
        <meshStandardMaterial color={SKIN} roughness={0.7} />
      </mesh>
    </>
  );
}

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
      onPointerOver={() => setCursor("pointer")}
      onPointerOut={() => setCursor("")}
    >
      {/* chubby body in a dark navy kurta */}
      <mesh ref={body} position={[0, -0.62, 0]} scale={[1.18, 1, 0.86]}>
        <capsuleGeometry args={[0.46, 0.5, 10, 28]} />
        <meshStandardMaterial color={KURTA} roughness={0.75} />
      </mesh>
      {/* placket + buttons */}
      <mesh position={[0, -0.3, 0.4]}>
        <boxGeometry args={[0.07, 0.55, 0.02]} />
        <meshStandardMaterial color="#1d1b2b" roughness={0.8} />
      </mesh>
      {[0, 1].map((i) => (
        <mesh key={i} position={[0, -0.14 - i * 0.16, 0.415]}>
          <sphereGeometry args={[0.028, 16, 16]} />
          <meshStandardMaterial color="#3a384d" roughness={0.4} />
        </mesh>
      ))}
      {/* mandarin collar + neck */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[0.13, 0.15, 0.2, 24]} />
        <meshStandardMaterial color={SKIN} roughness={0.8} />
      </mesh>
      <mesh position={[0, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.9, 1]}>
        <torusGeometry args={[0.2, 0.06, 14, 32]} />
        <meshStandardMaterial color={KURTA} roughness={0.8} />
      </mesh>

      {/* arms pivot at the shoulder */}
      <group ref={armR} position={[0.64, -0.34, 0]}>
        <Sleeve />
      </group>
      <group ref={armL} position={[-0.64, -0.34, 0]}>
        <Sleeve />
      </group>

      {/* head: big and round */}
      <group ref={head} position={[0, 0.52, 0]}>
        <mesh scale={[1.06, 1, 0.98]}>
          <sphereGeometry args={[0.56, 56, 56]} />
          <meshStandardMaterial color={SKIN} roughness={0.7} />
        </mesh>
        {/* hair: cap pushed back, side-swept quiff on top */}
        <mesh position={[0, 0.07, -0.05]} rotation={[-0.3, 0, 0]} scale={[1.05, 1, 1]}>
          <sphereGeometry args={[0.585, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color={HAIR} roughness={0.55} />
        </mesh>
        <mesh
          position={[-0.08, 0.5, 0.22]}
          rotation={[0, 0, 0.35]}
          scale={[1.7, 0.75, 1]}
        >
          <sphereGeometry args={[0.22, 28, 28]} />
          <meshStandardMaterial color={HAIR} roughness={0.55} />
        </mesh>
        <mesh position={[0.2, 0.46, 0.18]} rotation={[0, 0, -0.3]} scale={[1.3, 0.7, 1]}>
          <sphereGeometry args={[0.17, 24, 24]} />
          <meshStandardMaterial color={HAIR} roughness={0.55} />
        </mesh>
        {/* ears */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.58, -0.04, 0]} scale={[0.55, 1, 0.8]}>
            <sphereGeometry args={[0.11, 18, 18]} />
            <meshStandardMaterial color={SKIN} roughness={0.7} />
          </mesh>
        ))}
        {/* big cartoon eyes (blink by squashing the group) */}
        <group ref={eyes} position={[0, 0.0, 0]}>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.2, 0, 0.5]}>
              <mesh scale={[1, 1.08, 0.5]}>
                <sphereGeometry args={[0.09, 24, 24]} />
                <meshStandardMaterial color="#fbf7f0" roughness={0.3} />
              </mesh>
              <mesh position={[s * 0.004, -0.004, 0.035]} scale={[1, 1, 0.5]}>
                <sphereGeometry args={[0.062, 24, 24]} />
                <meshStandardMaterial color={IRIS} roughness={0.3} />
              </mesh>
              <mesh position={[s * 0.004, -0.004, 0.056]}>
                <sphereGeometry args={[0.033, 16, 16]} />
                <meshStandardMaterial color={EYE} roughness={0.2} />
              </mesh>
              <mesh position={[0.02, 0.025, 0.07]}>
                <sphereGeometry args={[0.014, 12, 12]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            </group>
          ))}
        </group>
        {/* thick brows */}
        {[-1, 1].map((s) => (
          <mesh
            key={s}
            position={[s * 0.2, 0.16, 0.5]}
            rotation={[0, 0, Math.PI / 2 - s * 0.14]}
          >
            <capsuleGeometry args={[0.022, 0.12, 6, 12]} />
            <meshStandardMaterial color={HAIR} roughness={0.6} />
          </mesh>
        ))}
        {/* rosy cheeks */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.34, -0.14, 0.4]} scale={[1, 0.65, 0.3]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial
              color={BLUSH}
              roughness={0.9}
              transparent
              opacity={0.5}
            />
          </mesh>
        ))}
        <mesh position={[0, -0.08, 0.545]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color={SKIN} roughness={0.7} />
        </mesh>
        {/* small, slightly lopsided smile */}
        <mesh position={[0.015, -0.18, 0.51]} rotation={[0, 0, Math.PI + 0.08]}>
          <torusGeometry args={[0.085, 0.013, 10, 32, Math.PI * 0.8]} />
          <meshStandardMaterial color="#7a3b2e" roughness={0.5} />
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
