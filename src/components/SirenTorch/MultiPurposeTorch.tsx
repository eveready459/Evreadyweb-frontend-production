"use client";
import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";


export default function MultiPurposeTorch() {
  const imgRef = useRef<HTMLDivElement | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const contentRefs = useRef<HTMLDivElement[]>([]);
  const uiRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    async function setupAnimation() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#animation-section",
          start: "top top",
          end: "+=500%",
          scrub: 1.2,
          // pin: true,
          // anticipatePin: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            if (progress < 0.2) setCurrentStep(1);
            else if (progress < 0.4) setCurrentStep(2);
            else if (progress < 0.6) setCurrentStep(3);
            else if (progress < 0.8) setCurrentStep(4);
            else setCurrentStep(5);
          },
        },
      });

      const mm = gsap.matchMedia();

      // Stage 1
      mm.add("(min-width: 1280px)", () => {
        gsap.to(imgRef.current, {
          rotation: -20,
          y: -650,
          x: -450,
          duration: 1,
          ease: "none",
        });
      });

      mm.add("(min-width: 768px) and (max-width: 1279px)", () => {
        gsap.to(imgRef.current, {
          rotation: -20,
          y: -350,
          x: -300,
          duration: 1,
          ease: "none",
        });
      });

      mm.add("(min-width: 640px) and (max-width: 767px)", () => {
        gsap.to(imgRef.current, {
          rotation: -20,
          y: -350,
          x: 0,
          duration: 1,
          ease: "none",
        });
      });

      mm.add("(max-width: 639px)", () => {
        gsap.to(imgRef.current, {
          rotation: 0,
          y: 0,
          x: 0,
          duration: 1,
          ease: "none",
        });
      });

      // Stage 2
      mm.add("(min-width: 1280px)", () => {
        timeline.to(imgRef.current, {
          y: -230,
          x: -300,
          scale: 0.8,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(min-width: 768px) and (max-width: 1279px)", () => {
        timeline.to(imgRef.current, {
          y: -150,
          x: -200,
          scale: 0.8,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(min-width: 640px) and (max-width: 767px)", () => {
        timeline.to(imgRef.current, {
          y: -150,
          x: -20,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(max-width: 639px)", () => {
        timeline.to(imgRef.current, {
          rotation: 0,
          y: 100,
          x: -20,
          duration: 1,
          ease: "none",
        });
      });

      // Stage 3
      mm.add("(min-width: 1280px)", () => {
        timeline.to(imgRef.current, {
          rotation: 0,
          y: -450,
          x: -300,
          scale: 0.8,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(min-width: 768px) and (max-width: 1279px)", () => {
        timeline.to(imgRef.current, {
          rotation: 0,
          y: -300,
          x: -200,
          scale: 0.8,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(min-width: 640px) and (max-width: 767px)", () => {
        timeline.to(imgRef.current, {
          rotation: 0,
          y: -300,
          x: 0,
          scale: 0.8,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(max-width: 639px)", () => {
        timeline.to(imgRef.current, {
          y: 100,
          x: 30,
          scale: 0.8,
          duration: 1,
          ease: "none",
        });
      });

      // Stage 4
      mm.add("(min-width: 1280px)", () => {
        timeline.to(imgRef.current, {
          rotation: 0,
          y: -150,
          x: -500,
          scale: 1.1,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(min-width: 768px) and (max-width: 1279px)", () => {
        timeline.to(imgRef.current, {
          y: -100,
          x: -200,
          scale: 1,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(min-width: 640px) and (max-width: 767px)", () => {
        timeline.to(imgRef.current, {
          y: -100,
          x: -20,
          rotation: 0,
          scale: 0.9,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(max-width: 639px)", () => {
        timeline.to(imgRef.current, {
          y: 100,
          x: 0,
          rotation: 0,
          scale: 1,
          duration: 1,
          ease: "none",
        });
      });

      // Stage 5
      mm.add("(min-width: 1280px)", () => {
        timeline.to(imgRef.current, {
          rotation: 24,
          y: 0,
          x: -600,
          scale: 1,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(min-width: 768px) and (max-width: 1279px)", () => {
        timeline.to(imgRef.current, {
          rotation: 30,
          y: 0,
          x: -400,
          scale: 1,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(min-width: 640px) and (max-width: 767px)", () => {
        timeline.to(imgRef.current, {
          rotation: 30,
          y: 100,
          x: -300,
          scale: 1,
          duration: 1,
          ease: "none",
        });
      });
      mm.add("(max-width: 639px)", () => {
        timeline.to(imgRef.current, {
          rotation: 30,
          y: 100,
          x: -150,
          scale: 1.3,
          duration: 1,
          ease: "none",
        });
      });

      contentRefs.current.forEach((el, i) => {
        gsap.set(el, {
          opacity: i === 0 ? 1 : 0,
          y: i === 0 ? 0 : 0,
          display: i === 0 ? "block" : "none",
        });
      });

      uiRefs.current.forEach((el, i) => {
        gsap.set(el, {
          opacity: i === 0 ? 1 : 0,
        });
      });
    }

    setupAnimation();
  }, []);

  useEffect(() => {
    async function animateStage() {
      const { gsap } = await import("gsap");

      contentRefs.current.forEach((el, i) => {
        if (i === currentStep - 1) {
          gsap.to(el, {
            opacity: 1,
            y: "-50%",
            display: "block",
            duration: 1.2,
            ease: "power2.out",
          });
        } else if (el.style.display === "block") {
          gsap.to(el, {
            opacity: 0,
            y: "-100%",
            display: "block",
            duration: .8,
            ease: "power2.out",
            onComplete: () => {
              gsap.set(el, { display: "none", y: 0 });
            },
          });
        } else {
          gsap.set(el, {
            opacity: 0,
            y: 0,
            display: "none",
          });
        }
      });

      uiRefs.current.forEach((el, i) => {
        if (i === currentStep - 1) {
          gsap.to(el, {
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
          });
        } else {
          gsap.to(el, {
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
          });
        }
      });
    }
    animateStage();
  }, [currentStep]);

  const contentData = [
    {
      title: "Personal Safety Alarm",
      description:
        "Be heard when it matters the most. The Eveready siren torch features an in-built safety alarm that delivers a deafeningly loud siren to deter attackers and alert people nearby, allowing you to call for help in any emergency.",
      specs: [
        {
          label: "100 Decibel",
          text: "Safety Alarm",
          description:
            "An ear-piercing sound to attract attention when you need it most.",
        },
        {
          label: "Easy to",
          text: "Pull Design",
          description:
            "Instantly activate the alarm with a simple tug on the keychain.",
        },
      ],
    },
    {
      title: "Durable Build",
      description:
        "Crafted with a durable ABS plastic body, the Eveready siren torch is built to easily withstand daily wear, bumps, and tough conditions while delivering consistent, reliable performance.",
      specs: [
        {
          label: "Sturdy ABS",
          text: "Plastic Body",
          description:
            "Built with strong materials to ensure long-lasting durability.",
        },
        {
          label: "Compact",
          text: "Lightweight Design",
          description:
            "Compact enough to easily slip into your handbag or pocket.",
        },
      ],
    },
    {
      title: "Side/Area light",
      description:
        "Along with a powerful main light, the Eveready siren torch also features a 1W sidelight to offer wide-area illumination for enhanced safety and visibility during emergencies and everyday use.",
      specs: [
        {
          label: "1W",
          text: "Torch",
          description: "Bright and efficient illumination anytime.",
        },
        {
          label: "Wide Area",
          text: "Illumination",
          description: "Illuminates a wider area for everyday and emergency use.",
        },
      ],
    },
    {
      title: "Rechargeable Torch",
      description:
        "Powered by rechargeable Li-ion batteries, the Eveready siren torch can be recharged up to 500 times. No downtime, no battery replacements – just fast, convenient charging for uninterrupted everyday use.",
      specs: [
        {
          label: "2.5 Hours",
          text: "Fast Charging",
          description: "Get fully charged in just 2.5 hours.",
        },
        {
          label: "Type B",
          text: "USB Cable",
          description: "Convenient and compatible charging option.",
        },
      ],
    },
    {
      title: "Multipurpose Torch",
      description:
        "Be it walking alone at night, facing an intruder, or being stranded on the road - the Eveready siren torch is your all-in-one safety tool. By combining high-power light with a loud safety siren, it ensures that you are ready for anything.",
      specs: [
        {
          label: "Emergency",
          text: "Ready",
          description:
            "A powerful torch with an in-built siren for instant protection.",
        },
        {
          label: "Outdoor",
          text: "Friendly",
          description: "An ideal companion for camping, travel, and everyday use.",
        },
      ],
    },
  ];

  return (
    <section className="bg-[#141414] relative overflow-hidden w-full">
      <div
        id="animation-section"
        className="relative h-screen w-full flex items-center justify-center overflow-hidden z-10"
      >
        <div
          ref={imgRef}
          className="absolute top-0 max-xl:top-0 max-w-[700px] max-xl:max-w-[500px] max-sm:max-w-[300px] w-full rotate-[24deg] z-10"
          style={{ transformOrigin: "left center" }}
        >
          <img src="/images/siren-torch-img.png" alt="Animated" />

          <div className="ui_element relative">
            {/* Stage 1 */}
            <div
              ref={(el) => {
                if (el) uiRefs.current[4] = el;
              }}
            >
              <motion.div
                className="absolute bottom-[1500px] max-xl:bottom-[1110px] max-sm:bottom-[650px] left-[90px] max-xl:left-[180px] max-sm:left-[90px] transform rotate-[-20deg] w-[1000px]"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src={"/images/stage-1-lighting.png"}
                  alt="siren"
                  priority
                  width={920}
                  height={600}
                  className="object-cover"
                  quality={100}
                />
              </motion.div>
              <div className="absolute bottom-[1460px] max-xl:bottom-[1045px] max-sm:bottom-[628px] left-[140px] max-xl:left-[100px] max-sm:left-[60px] transform [transform:rotate3d(1,0,1,0deg)]">
                <Image
                  src={"/images/stage-5-circle.gif"}
                  alt="siren"
                  priority
                  width={415}
                  height={125}
                  className="w-[430px] max-xl:w-[310px] max-sm:w-[185px] h-[120px] max-xl:h-[85px] max-sm:h-[50px]"
                  quality={100}
                />
              </div>
            </div>

            {/* Stage 2 */}
            <div
              ref={(el) => {
                if (el) uiRefs.current[3] = el;
              }}
            >
              <div className="absolute bottom-[800px] max-xl:bottom-[560px] max-sm:bottom-[330px] right-[60px] max-xl:right-[40px] max-sm:right-[15px] [transform:rotate3d(0,1,1,60deg)]">
                <Image
                  src={"/images/stage-5-circle.gif"}
                  alt="siren"
                  priority
                  width={250}
                  height={250}
                  className="w-[250px] h-[250px] max-xl:w-[200px] max-xl:h-[200px] max-sm:w-[130px] max-sm:h-[130px]"
                  quality={100}
                />
              </div>
            </div>

            {/* Stage 3 */}
            <div
              ref={(el) => {
                if (el) uiRefs.current[2] = el;
              }}
            >
              {/* <motion.div
                className="absolute bottom-[180px] max-xl:bottom-[50px] max-sm:bottom-[15px] left-[-100%] max-xl:left-[-610px] max-sm:left-[-130px]"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src={"/images/stage-3-lighting.png"}
                  alt="siren"
                  priority
                  width={650}
                  height={854}
                  className="w-[1300px] h-[1000px] max-sm:w-[300px] max-sm:h-[500px]"
                  quality={100}
                />
              </motion.div> */}
              <div className="absolute bottom-[410px] max-xl:bottom-[290px] max-sm:bottom-[170px] left-[185px] max-xl:left-[135px] max-sm:left-[83px]">
                <Image
                  src={"/images/stage-5-circle.gif"}
                  alt="siren"
                  priority
                  width={350}
                  height={350}
                  className="w-[200px] max-xl:w-[145px] max-sm:w-[80px] h-[520px] max-xl:h-[380px] max-sm:h-[240px]"
                  quality={100}
                />
              </div>
            </div>

            {/* Stage 4 */}
            <div
              ref={(el) => {
                if (el) uiRefs.current[1] = el;
              }}
            >
              <div className="absolute bottom-[920px] max-xl:bottom-[600px] max-sm:bottom-[360px] left-[-450px] max-xl:left-[-335px] max-sm:left-[-220px] transform rotate-[88deg]">
                <Image
                  src={"/images/stage-4-line-1.gif"}
                  alt="siren"
                  priority
                  width={450}
                  height={700}
                  className="w-[1150px] h-[100px] max-sm:w-[550px] max-sm:h-[40px]"
                  quality={100}
                />
              </div>
              <div className="absolute bottom-[800px] max-xl:bottom-[600px] max-sm:bottom-[360px] right-[-405px] max-xl:right-[-355px] max-sm:right-[-220px] transform rotate-[92deg]">
                <Image
                  src={"/images/stage-4-line-1.gif"}
                  alt="siren"
                  priority
                  width={450}
                  height={700}
                  className="w-[1050px] h-[100px] max-sm:w-[550px] max-sm:h-[40px] transform rotate-[180deg]"
                  quality={100}
                />
              </div>
            </div>

            {/* Stage 5 */}
            <div
              ref={(el) => {
                if (el) uiRefs.current[0] = el;
              }}
            >
              <div className="absolute bottom-[320px] max-2xl:bottom-[380px] max-xl:bottom-[220px] max-sm:bottom-[135px] left-0 max-2xl:left-[50px] max-md:left-[10px]">
                <Image
                  src={"/images/stage-5-circle.gif"}
                  alt="siren"
                  priority
                  width={300}
                  height={300}
                  className="w-[300px] h-[300px] max-2xl:w-[250px] max-2xl:h-[250px] max-sm:w-[150px] max-sm:h-[150px]"
                  quality={100}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content boxs */}
        {contentData.map((content, index) => (
          <div
            key={index}
            ref={(el) => {
              if (el) contentRefs.current[index] = el;
            }}
            className="absolute top-[calc(50%+80px)] max-md:top-[calc(50%+30px)] right-30 max-2xl:right-10 max-md:right-auto w-[700px] max-xl:w-[450px] p-[1px] bg-gradient-to-b from-[#898989] to-[rgba(35,35,35,0)] rounded-t-[40px] max-md:rounded-t-[30px] max-sm:rounded-t-[20px] rounded-b-[0] z-10 max-sm:w-full max-sm:max-w-[340px]"
          >
            <div className="flex flex-wrap gap-[40px] max-md:gap-[30px] max-sm:gap-[20px] flex-col py-[40px] px-[30px] bg-gradient-to-b from-[#141414] to-[rgba(0,0,0,0)] rounded-t-[40px] max-md:rounded-t-[30px] max-sm:rounded-t-[20px] rounded-b-[0]">
              <div className="flex flex-wrap gap-[30px] max-xl:gap-[20px]">
                <h2 className="font-normal italic text-[56px] max-xl:text-[30px] max-sm:text-[26px] leading-[89%] tracking-[-0.03em] uppercase text-[#D9D9D9]">
                  {content.title.split(" ")[0]}{" "}
                  <strong className="block">
                    {content.title.split(" ").slice(1).join(" ")}
                  </strong>
                </h2>
                <p className="font-normal not-italic text-[14px] leading-[150%] tracking-[-0.02em] text-[#D9D9D9]">
                  {content.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-[30px] max-xl:gap-[20px]">
                {content.specs.map((spec, i) => (
                  <div
                    key={i}
                    className="w-[230px] max-xl:w-[179px] flex flex-wrap gap-[5px]"
                  >
                    <h6 className="font-light not-italic text-[26px] max-xl:text-[22px] max-sm:text-[20px] leading-[100%] tracking-[-0.02em] text-[#888888]">
                      <strong className="font-extrabold text-[#EE1C25]">
                        {spec.label}
                      </strong>{" "}
                      {spec.text}
                    </h6>
                    <p className="font-normal not-italic text-[14px] leading-[120%] tracking-[-0.02em] text-[#D9D9D9]">
                      {spec.description}
                    </p>
                  </div>
                ))}
              </div>
              <div>
                <Link
  href="https://amzn.in/d/gVSNZsp"
  target="_blank"
  rel="noopener noreferrer"
  className="w-[185px] max-xl:w-[170px] text-center justify-center items-center leading-[38px] max-xl:leading-[28px] max-md:leading-[24px] btn_red"
>
  Buy Now
</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
