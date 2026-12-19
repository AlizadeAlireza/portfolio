import { useId } from "react";
import { techIcons } from "./heroTechIcons";

const wavePathClass =
  "[--wave-path:path('M-28_433_C75_366_142_390_229_438_S385_407_453_394_S589_443_660_431_S750_409_818_445_S943_482_1014_435_S1125_411_1160_432')]";
const waveGap = 39;

// Stagger the ten badges over the 24-second loop.
const badgeDelayClasses = [
  "[--hero-badge-delay:0s]",
  "[--hero-badge-delay:-2.4s]",
  "[--hero-badge-delay:-4.8s]",
  "[--hero-badge-delay:-7.2s]",
  "[--hero-badge-delay:-9.6s]",
  "[--hero-badge-delay:-12s]",
  "[--hero-badge-delay:-14.4s]",
  "[--hero-badge-delay:-16.8s]",
  "[--hero-badge-delay:-19.2s]",
  "[--hero-badge-delay:-21.6s]",
];

// Trace the team in the photograph's 1816×866 coordinate space.
const teamSilhouette = `M70 650
  C94 610 120 577 132 537 C142 496 155 471 183 457 C208 444 230 445 250 449
  C243 433 241 416 242 401 C240 369 257 346 285 338 C308 330 333 336 352 353
  C369 370 376 389 378 410 C382 429 379 451 381 468 C404 478 420 488 436 501
  C437 482 429 460 435 443 C442 416 463 399 488 397 C520 392 552 405 569 431
  L575 458 C597 452 611 449 631 448 C625 435 620 423 626 413 C628 383 638 358 656 344
  C676 329 703 328 721 334 C745 339 759 357 764 382 C772 405 766 433 756 453
  C793 458 819 480 824 512 L831 599 L1029 613 L1050 866 H70 Z`;

type Technology = keyof typeof techIcons;
const technologies = Object.keys(techIcons) as Technology[];

const stillBadges = [
  { x: 155, y: 399, icon: "React" },
  { x: 214, y: 412, icon: "TypeScript" },
  { x: 407, y: 367, icon: "Solidity" },
  { x: 589, y: 403, icon: "Python" },
  { x: 850, y: 427, icon: "AI" },
  { x: 939, y: 474, icon: "Docker" },
] as const;

function TechBadge({ icon, rim }: { icon: Technology; rim: string }) {
  return (
    <>
      <title>{icon}</title>
      <circle r="26" fill="#000" stroke={rim} strokeWidth="1.25" />
      {techIcons[icon]}
    </>
  );
}

export default function HeroTechWaves({ className }: { className?: string } = {}) {
  const id = useId();
  const waveGradient = `${id}-wave`;
  const badgeRim = `${id}-badge-rim`;
  const backgroundMask = `${id}-background`;

  // Match the photo's cover scale and crop so its silhouette stays aligned.
  return (
    <svg
      aria-hidden="true"
      className={className ?? "pointer-events-none absolute bottom-0 left-[12%] h-auto w-[max(100cqw,calc(100cqh*1816/866))] -translate-x-[12%] lg:top-1/2 lg:bottom-auto lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"}
      viewBox="0 0 1816 866"
      fill="none"
    >
      <defs>
        <linearGradient id={waveGradient} x1="0" x2="1100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#b463fa" stopOpacity="0.72" />
          <stop offset="0.24" stopColor="#ac7bff" stopOpacity="0.82" />
          <stop offset="0.75" stopColor="#6658f2" stopOpacity="0.66" />
          <stop offset="1" stopColor="#392ef6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={badgeRim} x2="1" y2="1">
          <stop stopColor="#a1a0b2" />
          <stop offset="0.5" stopColor="#404858" />
          <stop offset="1" stopColor="#151b29" />
        </linearGradient>
        <mask id={backgroundMask} maskUnits="userSpaceOnUse" width="1816" height="866">
          <rect width="1816" height="866" fill="white" />
          <path d={teamSilhouette} fill="black" stroke="black" strokeWidth="3" strokeLinejoin="round" />
        </mask>
      </defs>
      <g mask={`url(#${backgroundMask})`}>
        <g className={wavePathClass} transform="translate(0 -22)">
          <path className="[d:var(--wave-path)]" stroke={`url(#${waveGradient})`} strokeWidth="2.4" />
          <path
            className="[d:var(--wave-path)]"
            transform={`translate(0 ${waveGap})`}
            stroke={`url(#${waveGradient})`}
            strokeWidth="2"
            opacity="0.73"
          />

          <g className="motion-reduce:hidden">
            {technologies.map((icon, index) => (
              <g key={icon} transform={`translate(0 ${(index % 2) * waveGap})`}>
                <g
                  className={`opacity-0 [offset-anchor:0_0] [offset-path:var(--wave-path)] [offset-rotate:0deg] motion-safe:animate-hero-badge ${badgeDelayClasses[index] ?? ""}`}
                >
                  <TechBadge icon={icon} rim={`url(#${badgeRim})`} />
                </g>
              </g>
            ))}
          </g>

          <g className="hidden motion-reduce:inline">
            {stillBadges.map(({ x, y, icon }) => (
              <g key={icon} transform={`translate(${x} ${y})`}>
                <TechBadge icon={icon} rim={`url(#${badgeRim})`} />
              </g>
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}
