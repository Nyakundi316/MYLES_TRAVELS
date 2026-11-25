import Image from "next/image";
import { easeIn, easeInOut, easeOut, motion, useTransform, type MotionValue } from "motion/react";
import { PHOTOS } from "./journey";

type SceneProps = { progress: MotionValue<number>; still: boolean };

const stage = "absolute inset-x-0 top-0 h-lvh overflow-hidden";

export function CoastShot({ progress, still }: SceneProps) {
  // Walking up the beach toward the trees.
  const zoom = useTransform(progress, [0, 0.185], [1, 1.18]);
  const fade = useTransform(progress, [0.18, 0.19], [1, 0]);

  return (
    <motion.div style={{ opacity: fade, scale: still ? 1 : zoom }} className={`${stage} origin-[60%_62%] will-change-transform`}>
      <Image
        src={PHOTOS.coast.src}
        alt={PHOTOS.coast.alt}
        fill
        sizes="100vw"
        placeholder="blur"
        loading="eager"
        fetchPriority="high"
        className="object-cover object-[66%_50%] md:object-center"
      />
    </motion.div>
  );
}

// The Mara is two beats: arrive among the elephants as the bush opens, then the
// game drive slides in over them like a turn of the head toward the truck.
export function MaraShots({ progress, still }: SceneProps) {
  const herdShow = useTransform(progress, [0.185, 0.19, 0.392, 0.395], [0, 1, 1, 0]);
  const herdSettle = useTransform(progress, [0.205, 0.31], [1.25, 1], { ease: easeOut });
  const herdPan = useTransform(progress, [0.3, 0.335, 0.39], ["0%", "-2%", "-32%"], { ease: [easeInOut, easeIn] });
  const herdDim = useTransform(progress, [0.335, 0.39], [0, 0.55]);

  const driveIn = useTransform(progress, [0.335, 0.39], ["100%", "0%"], { ease: easeInOut });
  const driveFade = useTransform(progress, [0.335, 0.345, 0.548, 0.552], [0, 1, 1, 0]);
  const drivePush = useTransform(progress, [0.335, 0.46], [1.1, 1], { ease: easeOut });
  // Tilting up into the cloud: the ground drops away.
  const sink = useTransform(progress, [0.47, 0.552], ["0vh", "18vh"], { ease: easeIn });

  return (
    <>
      <motion.div
        style={{ opacity: herdShow, scale: still ? 1 : herdSettle, x: still ? "0%" : herdPan }}
        className={`${stage} origin-[45%_60%] will-change-transform`}
      >
        <Image
          src={PHOTOS.elephants.src}
          alt={PHOTOS.elephants.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          fetchPriority="low"
          className="object-cover object-[42%_50%] md:object-center"
        />
        <motion.div style={{ opacity: still ? 0 : herdDim }} className="absolute inset-0 bg-black" />
      </motion.div>

      <motion.div
        style={{ opacity: driveFade, x: still ? "0%" : driveIn, y: still ? "0vh" : sink, scale: still ? 1 : drivePush }}
        className={`${stage} origin-[62%_55%] shadow-[-60px_0_90px_rgba(0,0,0,0.55)] will-change-transform`}
      >
        <Image
          src={PHOTOS.gameDrive.src}
          alt={PHOTOS.gameDrive.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          fetchPriority="low"
          className="object-cover object-[72%_50%] md:object-center"
        />
      </motion.div>
    </>
  );
}

// Climbing out of the Mara and up through the cloud deck: the fog bank comes
// down from above, swallows the frame, and drops away below the peaks.
export function CloudPass({ progress, still }: SceneProps) {
  const drift = useTransform(progress, [0.47, 0.545, 0.565, 0.64], ["-100%", "0%", "0%", "100%"], {
    ease: [easeOut, (t) => t, easeIn],
  });
  const whiteout = useTransform(progress, [0.5, 0.545, 0.57, 0.63], [0, 1, 1, 0]);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ y: still ? "100%" : drift }}
        className="pointer-events-none absolute inset-x-0 top-[-30%] z-[18] h-[160%] [mask-image:linear-gradient(to_bottom,transparent,#000_22%,#000_78%,transparent)] will-change-transform"
      >
        <Image src={PHOTOS.clouds.src} alt="" fill sizes="100vw" fetchPriority="low" className="object-cover" />
      </motion.div>
      <motion.div aria-hidden style={{ opacity: whiteout }} className="pointer-events-none absolute inset-x-0 top-0 z-[19] h-lvh bg-[#e8edf0]" />
    </>
  );
}

export function MountainShot({ progress, still }: SceneProps) {
  // Lingers, then dissolves slowly into the evening scene underneath it.
  const show = useTransform(progress, [0.546, 0.55, 0.79, 0.83], [0, 1, 1, 0]);
  // Rising above the deck: the peaks come down into frame as the fog clears.
  const descend = useTransform(progress, [0.555, 0.66], ["-9vh", "0vh"], { ease: easeOut });
  const settle = useTransform(progress, [0.555, 0.68], [1.16, 1], { ease: easeOut });
  // Late afternoon: the light over the peaks goes gold before the sunset takes over.
  const goldenHour = useTransform(progress, [0.74, 0.81], [0, 0.85]);

  return (
    <motion.div
      style={{ opacity: show, y: still ? "0vh" : descend, scale: still ? 1 : settle }}
      className={`${stage} origin-[55%_40%] will-change-transform`}
    >
      <Image
        src={PHOTOS.mountain.src}
        alt={PHOTOS.mountain.alt}
        fill
        sizes="100vw"
        placeholder="blur"
        fetchPriority="low"
        className="object-cover object-[56%_50%] md:object-center"
      />
      <motion.div
        aria-hidden
        style={{ opacity: goldenHour }}
        className="absolute inset-0 bg-linear-to-b from-[#ff9a5c] via-[#e2603f] to-[#3a1424] mix-blend-multiply"
      />
    </motion.div>
  );
}

// Evening in the Mara, and the end of the ride: the journey hands over to the visitor here.
// It sits under the mountain from .78 and is revealed as the peaks dissolve, then pulls back
// slowly for as long as the booking panel is up.
export function SunsetShot({ progress, still }: SceneProps) {
  const show = useTransform(progress, [0.78, 0.785], [0, 1]);
  const pullBack = useTransform(progress, [0.785, 1], [1.14, 1], { ease: easeOut });

  return (
    <motion.div style={{ opacity: show, scale: still ? 1 : pullBack }} className={`${stage} origin-[36%_42%] will-change-transform`}>
      <Image
        src={PHOTOS.sunset.src}
        alt={PHOTOS.sunset.alt}
        fill
        sizes="100vw"
        placeholder="blur"
        fetchPriority="low"
        className="object-cover object-[38%_50%] md:object-center"
      />
    </motion.div>
  );
}
