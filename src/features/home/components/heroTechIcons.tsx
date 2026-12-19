import reactLogo from "../../../assets/react.svg";
// Monochrome brand artwork from https://github.com/simple-icons/simple-icons.
import langChainLogo from "../../../assets/tech/langchain.svg";
import nestLogo from "../../../assets/tech/nestjs.svg";
import nextLogo from "../../../assets/tech/nextdotjs.svg";
import rustLogo from "../../../assets/tech/rust.svg";

export const techIcons = {
  React: <image href={reactLogo} x="-15" y="-14" width="30" height="28" />,
  "Next.js": <image href={nextLogo} x="-14" y="-14" width="28" height="28" />,
  TypeScript: (
    <>
      <rect x="-13" y="-13" width="26" height="26" rx="4" fill="#3178c6" />
      <text y="3" className="fill-white font-mono text-sm font-bold" textAnchor="middle" dominantBaseline="central">TS</text>
    </>
  ),
  Rust: <image href={rustLogo} x="-15" y="-15" width="30" height="30" />,
  Solidity: (
    <g transform="translate(-12 -17) scale(1.4)">
      <path d="M12 0H4L0 7h8z" fill="#bec5d8" />
      <path d="M12 0l4 7H8zM0 17l4 7 4-7z" fill="#e6e9f4" />
      <path d="M16 7l-4 7-4-7zM0 17l4-7 4 7z" fill="#71809c" />
      <path d="M4 24h8l4-7H8z" fill="#a2acc4" />
    </g>
  ),
  Hardhat: (
    <>
      <path d="M-14 5v-2a14 14 0 0 1 11-14v-2h6v2A14 14 0 0 1 14 3v2h3v5h-34V5z" fill="#ffce48" />
      <path d="M-3-10v9M3-10v9M-14 5h28" stroke="#b46f20" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  Python: (
    <svg x="-14" y="-14" width="28" height="28" viewBox="0 0 24 24">
      <path fill="#79baff" d="M12 1C6 1 5 3 5 5v3h7v1H4C2 9 1 10.5 1 13s1 4 3 4h2v-3c0-2 1.5-3 3-3h6c2 0 3-1 3-3V5c0-2.5-2-4-6-4ZM8 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
      <path fill="#ffda74" d="M12 23c6 0 7-2 7-4v-3h-7v-1h8c2 0 3-1.5 3-4s-1-4-3-4h-1v2c0 2-1.5 3-3 3h-6c-2 0-3 1-3 3v4c0 2.5 2 4 5 4Zm4-5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
    </svg>
  ),
  LangChain: <image href={langChainLogo} x="-17" y="-17" width="34" height="34" />,
  AI: (
    <text y="1" className="fill-[#decaff] font-mono text-lg font-bold" textAnchor="middle" dominantBaseline="central">AI</text>
  ),
  NestJS: <image href={nestLogo} x="-15" y="-15" width="30" height="30" />,
  Docker: (
    <path
      fill="#32aaff"
      d="M-7-11h4v4h-4zM-2-11h4v4h-4zM3-11h4v4H3zM3-16h4v4H3zM-12-6h4v4h-4zM-7-6h4v4h-4zM-2-6h4v4h-4zM3-6h4v4H3zM8-6h4v4H8zM-15-1H12c1-1 2-3 1-5 3 0 4 2 4 3 2 0 3 1 4 2-1 2-3 3-6 3-3 7-8 10-17 10-7 0-12-4-13-13Z"
    />
  ),
  "Smart contract": (
    <g stroke="#8ee1d9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-10-14H3l7 7v21h-20zM3-14v7h7" />
      <path d="m-3-2-4 4 4 4m6-8 4 4-4 4" />
    </g>
  ),
};
