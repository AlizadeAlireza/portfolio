import useTypingCycle from "./useTypingCycle";

const snippets = [
  {
    filename: "codekilid.ts",
    source: [
      'const brand = "CodeKilid";',
      "",
      "function launch(name: string) {",
      '  return `Hello from ${name}!`;',
      "}",
      "",
      "console.log(launch(brand));",
    ].join("\n"),
  },
  {
    filename: "codekilid.py",
    source: [
      'brand = "CodeKilid"',
      "",
      "def launch(name: str) -> str:",
      '    return f"Hello from {name}!"',
      "",
      "print(launch(brand))",
    ].join("\n"),
  },
  {
    filename: "codekilid.rs",
    source: [
      "fn launch(name: &str) -> String {",
      '    format!("Hello from {name}!")',
      "}",
      "",
      "fn main() {",
      '    let brand = "CodeKilid";',
      '    println!("{}", launch(brand));',
      "}",
    ].join("\n"),
  },
];

function highlight(source: string) {
  const tokens: { start: number; text: string; className?: string }[] = [];
  const pattern = /(?<literal>`[^`]*`|f?"[^"\n]*")|(?<keyword>\b(?:const|function|return|def|fn|let|string|str|String)\b)|\b(?:launch|format|println|print|console|log|main)\b!?/g;
  let position = 0;

  for (const match of source.matchAll(pattern)) {
    const start = match.index;
    if (position < start) {
      tokens.push({ start: position, text: source.slice(position, start) });
    }
    tokens.push({
      start,
      text: match[0],
      className: match.groups?.literal
        ? "text-brand-orange"
        : match.groups?.keyword
          ? "text-[#9200dd] dark:text-purple-300"
          : "text-[#3430eb] dark:text-indigo-300",
    });
    position = start + match[0].length;
  }
  if (position < source.length) {
    tokens.push({ start: position, text: source.slice(position) });
  }
  return tokens;
}

const examples = snippets.map(({ filename, source }) => ({
  filename,
  length: source.length,
  lineCount: source.split("\n").length,
  tokens: highlight(source),
}));

const lineCount = Math.max(...examples.map((example) => example.lineCount));
const exampleLengths = examples.map((example) => example.length);

export default function HeroCodeEditor() {
  const frame = useTypingCycle(exampleLengths);
  const example = examples[frame.index];
  const visibleTokens = example.tokens
    .filter(({ start }) => start < frame.visible)
    .map(({ start, text, className }) => (
      <span key={start} className={className}>
        {text.slice(0, frame.visible - start)}
      </span>
    ));

  return (
    <div className="absolute inset-[13%_2%_4%_24%] overflow-hidden rounded-[1.5cqw] border border-[#e7eaf0] dark:border-divider bg-[#ffffff94] dark:bg-panel/90 font-[family-name:ui-monospace,monospace]">
      <div className="border-b border-[#edf0f4] dark:border-divider px-[3cqw] py-[0.35cqw] text-center text-[1.35cqw] leading-normal font-bold">
        <span className="text-brand-orange">src ›</span> {example.filename}
      </div>
      <div className="relative px-[1.9cqw] py-[1.25cqw] text-[2.05cqw] leading-[1.34]">
        <pre className="font-medium text-[#191b44] dark:text-hero-ink">
          <code>
            {visibleTokens}
            {frame.visible < example.length && (
              <span className="inline-block h-[0.9em] w-px animate-pulse bg-brand-orange align-[-0.06em] motion-reduce:hidden" />
            )}
          </code>
        </pre>
        <div className="absolute top-[1.25cqw] right-[1cqw] grid text-right text-[#aeb8c8]">
          {Array.from({ length: lineCount }, (_, index) => (
            <span key={index} className="font-normal">{index + 1}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
