import Image from "next/image";
import { easeIn, easeOut, motion, useTransform, type MotionValue } from "motion/react";
import pineSoft from "@/public/journey/pine-canopy-soft.webp";
import { PHOTOS } from "./journey";

// The pine cut-out hangs from its top edge. Each bough is pinned to a screen
// edge and rotated so "down" in the photo points into the frame.
type Edge = "top" | "right" | "bottom" | "left";

// reach: how deep into the frame the foliage hangs, in % of the cut-out's height
// swing: degrees around the point where the bough meets the edge · grow: scale
type Pose = { reach: number; swing: number; grow: number };

type BoughSpec = {
  id: string;
  edge: Edge;
  along: number; // % along that edge
  width: number; // vmax, so portrait phones still end up fully covered
  haze?: number; // far boughs read lighter
  soft?: boolean; // out-of-focus copy for the ones nearest the lens
  flip?: boolean;
  rest: Pose;
  shut: Pose;
  gone: Pose;
  closing: readonly [number, number];
  opening: readonly [number, number];
};

const pose = (reach: number, swing: number, grow: number): Pose => ({ reach, swing, grow });

const EDGES: Record<Edge, { angle: number; at: (along: number) => { left: string; top: string } }> = {
  top: { angle: 0, at: (a) => ({ left: `${a}%`, top: "0%" }) },
  right: { angle: 90, at: (a) => ({ left: "100%", top: `${a}%` }) },
  bottom: { angle: 180, at: (a) => ({ left: `${a}%`, top: "100%" }) },
  left: { angle: -90, at: (a) => ({ left: "0%", top: `${a}%` }) },
};

// Back to front. At rest only a few tufts frame the beach (bottom-left and the
// right, where the casuarinas already are) so the headline keeps clear sky.
export const THICKET: BoughSpec[] = [
  { id: "far-top", edge: "top", along: 40, width: 62, haze: 0.55,
    rest: pose(0, 0, 0.9), shut: pose(72, -4, 1.15), gone: pose(0, -10, 1.5), closing: [0.07, 0.155], opening: [0.225, 0.275] },
  { id: "far-bottom", edge: "bottom", along: 62, width: 64, haze: 0.55,
    rest: pose(0, 0, 0.9), shut: pose(70, 6, 1.15), gone: pose(0, 12, 1.5), closing: [0.08, 0.16], opening: [0.225, 0.28] },
  { id: "far-left", edge: "left", along: 40, width: 70, haze: 0.6,
    rest: pose(0, 0, 0.9), shut: pose(75, 5, 1.2), gone: pose(0, 14, 1.5), closing: [0.06, 0.15], opening: [0.22, 0.27] },
  { id: "far-right", edge: "right", along: 30, width: 70, haze: 0.6, flip: true,
    rest: pose(0, 0, 0.9), shut: pose(75, -5, 1.2), gone: pose(0, -14, 1.5), closing: [0.065, 0.155], opening: [0.22, 0.27] },

  { id: "mid-top-right", edge: "top", along: 86, width: 70, haze: 0.85,
    rest: pose(22, -3, 1), shut: pose(85, 4, 1.25), gone: pose(0, 18, 1.8), closing: [0.03, 0.13], opening: [0.212, 0.262] },
  { id: "mid-left-low", edge: "left", along: 80, width: 72, haze: 0.85,
    rest: pose(15, 0, 1), shut: pose(82, -6, 1.3), gone: pose(0, -20, 1.8), closing: [0.025, 0.12], opening: [0.212, 0.26] },
  { id: "mid-right", edge: "right", along: 62, width: 74, haze: 0.85, flip: true,
    rest: pose(10, 2, 1), shut: pose(84, 6, 1.3), gone: pose(0, 20, 1.8), closing: [0.04, 0.13], opening: [0.212, 0.262] },
  { id: "mid-bottom-left", edge: "bottom", along: 20, width: 66, haze: 0.85,
    rest: pose(12, 4, 1), shut: pose(80, -4, 1.3), gone: pose(0, -16, 1.8), closing: [0.035, 0.125], opening: [0.21, 0.26] },

  { id: "near-top-left", edge: "top", along: 18, width: 80,
    rest: pose(0, 0, 1), shut: pose(78, -6, 1.4), gone: pose(0, -22, 2.1), closing: [0.1, 0.165], opening: [0.205, 0.245] },
  { id: "near-right-low", edge: "right", along: 85, width: 82, flip: true,
    rest: pose(0, 0, 1), shut: pose(80, 4, 1.4), gone: pose(0, 22, 2.1), closing: [0.105, 0.168], opening: [0.205, 0.245] },

  // Right in front of the lens: last to close, first to swing away.
  { id: "seal-left", edge: "left", along: 50, width: 96, soft: true,
    rest: pose(0, 0, 1.1), shut: pose(70, 0, 1.5), gone: pose(0, -16, 2.4), closing: [0.12, 0.17], opening: [0.205, 0.238] },
  { id: "seal-right", edge: "right", along: 45, width: 96, soft: true, flip: true,
    rest: pose(0, 0, 1.1), shut: pose(70, 0, 1.5), gone: pose(0, 16, 2.4), closing: [0.125, 0.172], opening: [0.205, 0.24] },
];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

function poseAt(spec: BoughSpec, p: number): Pose {
  const inward = easeOut(clamp01((p - spec.closing[0]) / (spec.closing[1] - spec.closing[0])));
  const outward = easeIn(clamp01((p - spec.opening[0]) / (spec.opening[1] - spec.opening[0])));
  const at = (key: keyof Pose) => mix(mix(spec.rest[key], spec.shut[key], inward), spec.gone[key], outward);
  return { reach: at("reach"), swing: at("swing"), grow: at("grow") };
}

// Scaling pivots on the edge, so pull back by the scaled height: reach 0 is
// fully out of frame at any size.
const hang = ({ reach, swing, grow }: Pose) =>
  `translateY(${(reach - grow * 100).toFixed(2)}%) rotate(${swing.toFixed(2)}deg) scale(${grow.toFixed(3)})`;

function Bough({ spec, progress, still }: { spec: BoughSpec; progress: MotionValue<number>; still: boolean }) {
  const transform = useTransform(progress, (p) => hang(poseAt(spec, p)));
  const fade = useTransform(progress, [spec.opening[0], spec.opening[0] + 0.03], [spec.haze ?? 1, 0]);
  const edge = EDGES[spec.edge];

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute z-30"
      style={{ ...edge.at(spec.along), width: `${spec.width}vmax`, transform: `translateX(-50%) rotate(${edge.angle}deg)`, transformOrigin: "50% 0" }}
    >
      <motion.div
        className="origin-top will-change-transform"
        style={{ transform: still ? hang(spec.rest) : transform, opacity: still ? fade : (spec.haze ?? 1) }}
      >
        <Image
          src={spec.soft ? pineSoft : PHOTOS.pine.src}
          alt=""
          loading="eager"
          sizes={`${spec.width}vmax`}
          className={`h-auto w-full select-none ${spec.flip ? "-scale-x-100" : ""}`}
        />
      </motion.div>
    </div>
  );
}

export function Thicket({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  return THICKET.map((spec) => <Bough key={spec.id} spec={spec} progress={progress} still={still} />);
}

// Behind the boughs once the bush is shut: dim green with light coming through
// the middle, then the Mara's late-afternoon gold as the branches part.
export function BushBacking({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  const dusk = useTransform(progress, [0.04, 0.15, 0.215, 0.27], [0, 1, 1, 0]);
  const thick = useTransform(progress, [0.12, 0.172, 0.205, 0.245], [0, 1, 1, 0]);
  const light = useTransform(progress, [0.2, 0.222, 0.27], [0, 0.75, 0]);
  const bloom = useTransform(progress, [0.2, 0.27], [0.55, 1.5]);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ opacity: dusk }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-lvh bg-[radial-gradient(ellipse_at_50%_50%,transparent_25%,rgba(4,12,7,0.9)_80%)] will-change-[opacity]"
      />
      <motion.div
        aria-hidden
        style={{ opacity: thick }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-lvh overflow-hidden bg-[radial-gradient(ellipse_at_50%_48%,#5a8a5c_0%,#24452d_40%,#08140c_100%)] will-change-[opacity]"
      >
        <Image src={PHOTOS.pine.src} alt="" sizes="140vmax" className="absolute -left-[20vmax] top-[-12vmax] w-[140vmax] max-w-none opacity-80" />
        <Image src={PHOTOS.pine.src} alt="" sizes="140vmax" className="absolute -right-[24vmax] bottom-[-30vmax] w-[140vmax] max-w-none rotate-180 opacity-70" />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ opacity: light, scale: still ? 1 : bloom }}
        className="pointer-events-none absolute inset-x-0 top-0 z-[25] h-lvh bg-[radial-gradient(circle_at_50%_55%,rgba(255,214,150,0.9),rgba(240,170,90,0.4)_30%,transparent_62%)] will-change-transform"
      />
    </>
  );
}
