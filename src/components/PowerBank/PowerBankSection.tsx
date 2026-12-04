"use client";
import Link from "next/link";
import React, { useEffect, useRef, Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Reference image for stage 4 angle: /mnt/data/3.png

// ---------------- 3D MODEL ----------------
type PowerbankModelProps = {
  modelRef: React.MutableRefObject<THREE.Object3D | null>;
  onModelReady: () => void;
};

function PowerbankModel({ modelRef, onModelReady }: PowerbankModelProps) {
  const gltf = useGLTF("/3D/powerbank.glb") as any;
  const { scene } = gltf;

  const wrapperRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    if (!scene) return;
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    while (wrapper.children.length) wrapper.remove(wrapper.children[0]);
    wrapper.add(scene);

    // base scale: 1 keeps stage scales intuitive
    wrapper.scale.set(1, 1, 1);

    // visual offset inside wrapper (safe to mutate)
    wrapper.position.set(0, -1, 0);
    wrapper.rotation.set(0, Math.PI, 0);

    modelRef.current = wrapper;
    onModelReady();

    return () => {
      if (modelRef.current === wrapper) modelRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene]);

  return (
    <group ref={wrapperRef}>
      <primitive object={scene} />
    </group>
  );
}

// ---------------- MAIN SECTION ----------------
export default function PowerBankSection() {
  const PowerBankRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modelRef = useRef<THREE.Object3D | null>(null);

  const [isLoaded, setIsLoaded] = useState(false);
  const [modelReady, setModelReady] = useState(false);

  const currentStageRef = useRef<number>(1);

  // STAGE ANGLES now includes stages 1..6
  // Note: Stage 4 approximates the angle from the provided image at /mnt/data/3.png
  const STAGE_ANGLES = [
    
    { x: 0, y: Math.PI, z: 0, scale: 1 }, // Stage 1
    { x: 0, y: Math.PI * -0.6, z: 0, scale: 1 }, // Stage 2
    { x: 0, y: Math.PI * 0.5, z: 0, scale: 1 }, // Stage 3

    // Stage 4: matched to provided image (tilt forward + slight yaw)
    { x: -1, y: Math.PI * -1, z: -0.4, scale: 1 },
    { x: 0, y: Math.PI * -0.5, z: 0, scale: 1 },
    // Stage 5: random but pleasant angle
    { x: 0, y: Math.PI * -0.5, z: 0, scale: 1 },
    // Stage 6: another random dramatic angle
    
  ];

  function applyStageAngle(stageIndex: number) {
    const m = modelRef.current as THREE.Object3D | null;
    if (!m) return;

    const a = STAGE_ANGLES[stageIndex - 1];
    if (!a) return;

    if ((m as any).rotation) {
      gsap.to((m as any).rotation, {
        x: a.x,
        y: a.y,
        z: a.z,
        duration: 1,
        ease: "power2.out",
      });
    } else {
      const target = new THREE.Euler(a.x, a.y, a.z);
      const quat = new THREE.Quaternion().setFromEuler(target);
      gsap.to(m.quaternion, {
        x: quat.x,
        y: quat.y,
        z: quat.z,
        w: quat.w,
        duration: 1,
        ease: "power2.out",
      });
    }

    if ((m as any).scale) {
      gsap.to((m as any).scale, {
        x: a.scale,
        y: a.scale,
        z: a.scale,
        duration: 1,
        ease: "power2.out",
      });
    }
  }

  // RESET SCROLL
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    ScrollTrigger.getAll().forEach((t) => t.kill());

    const id = window.setTimeout(() => setIsLoaded(true), 300);
    return () => window.clearTimeout(id);
  }, []);

  // FADE-IN ANIMATION
  useEffect(() => {
    if (!isLoaded || !PowerBankRef.current || !modelReady) return;

    const el = PowerBankRef.current;

    gsap.set(el, {
      opacity: 0,
      x: 0,
      y: 0,
      scale: 1,
      position: "absolute",
      left: "50%",
      top: "50%",
      xPercent: -50,
      yPercent: -35,
      transformOrigin: "50% 50%",
    });

    gsap.to(el, {
      opacity: 1,
      duration: 1.2,
      ease: "power2.out",
    });
  }, [isLoaded, modelReady]);

  // SCROLL ANIMATION + STAGE CHANGE
  useEffect(() => {
    if (!isLoaded || !PowerBankRef.current || !containerRef.current) return;

    const el = PowerBankRef.current;

    ScrollTrigger.getAll().forEach((t) => t.kill());

    // increase end distance so more stages have room (6 stages => longer scroll)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=600%",
        scrub: 1.5,
        pin: true,
        anticipatePin: 1,
      },
    });

    // create more internal tweens to space timeline across the scroll
    tl.to(el, {
      left: "50%",
      top: "50%",
      xPercent: -50,
      yPercent: -35,
      scale: 1,
      duration: 2,
      ease: "power2.out",
    });

    // add five placeholder tweens (total timeline length larger)
    tl.to(el, { scale: 1, duration: 2, ease: "power1.inOut" });
    tl.to(el, { scale: 1, duration: 2, ease: "power1.inOut" });
    tl.to(el, { scale: 1, duration: 2, ease: "power1.inOut" });
    tl.to(el, { scale: 1, duration: 2, ease: "power1.inOut" });
    tl.to(el, { scale: 1, duration: 2, ease: "power1.inOut" });

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "+=600%",
      scrub: false,
      onUpdate: (self) => {
        if (!modelRef.current) return;

        const progress = self.progress; // 0 -> 1
        const stage = Math.min(
          STAGE_ANGLES.length,
          Math.max(1, Math.floor(progress * STAGE_ANGLES.length) + 1)
        );

        if (stage !== currentStageRef.current) {
          currentStageRef.current = stage;
          applyStageAngle(stage);
        }
      },
    });

    return () => {
      tl.kill();
      st.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded]);

  // INITIAL STAGE SET
  useEffect(() => {
    if (modelReady && modelRef.current) {
      applyStageAngle(1);
      currentStageRef.current = 1;
    }
  }, [modelReady]);

  const handleModelReady = () => {
    setModelReady(true);
  };

  return (
    <section className="bg-[#fff] bg-cover bg-center bg-fixed relative overflow-hidden">
      <div
        ref={containerRef}
        className="relative h-screen max-2xl:h-[730px] max-md:h-[600px] w-full flex items-center justify-center max-w-[1600px] mx-auto px-5"
      >
        {/* 3D MODEL */}
        <div
          ref={PowerBankRef}
          className="absolute z-10 w-full h-full"
          style={{
            visibility: isLoaded ? "visible" : "hidden",
            willChange: "transform, opacity",
          }}
        >
          <Canvas camera={{ position: [0, 0, 15], fov: 40 }} className="h-[700px]">
            <ambientLight intensity={1} />
            <directionalLight position={[0, 0, 5]} intensity={1} />

            <Suspense fallback={null}>
              <PowerbankModel modelRef={modelRef} onModelReady={handleModelReady} />
            </Suspense>

            <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
          </Canvas>
        </div>
      </div>
    </section>
  );
}
