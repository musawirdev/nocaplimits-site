const MODELS = [
  "auto",
  "claude-sonnet-4-5",
  "claude-haiku-4-5",
  "claude-opus-4-8",
  "claude-fable-5",
  "gpt-5-4",
  "gpt-5-4-mini",
  "gpt-5-5",
  "grok-4-5",
  "deepseek-v4-pro",
  "gemini-3-5-flash",
  "qwen3-7-max",
  "kimi-k2-6",
  "glm-5",
  "minimax-m3",
];

export const ModelMarquee = () => {
  const row = [...MODELS, ...MODELS];

  return (
    <div
      className="marquee-mask w-full overflow-hidden border-y border-white/[0.06] py-5"
      aria-hidden
    >
      <div className="marquee-track">
        {row.map((m, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-mono text-sm text-zinc-600">
            <span className="px-6">{m}</span>
            <span className="text-zinc-800">·</span>
          </span>
        ))}
      </div>
    </div>
  );
};
