import { AGENT_PROMPT } from "../constants/snippets";
import { CopyButton } from "./ui";

/** A prompt people can paste into Claude Code, Cursor, Codex and similar tools. */
export default function PromptBar() {
  return (
    <div className="max-w-xl">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-900">Or give this to your coding agent</p>
        <CopyButton text={AGENT_PROMPT} label="Copy the prompt for your coding agent" />
      </div>
      <p className="mt-2 bg-slate-100 px-4 py-3 font-mono text-[13px] leading-relaxed text-slate-800 [overflow-wrap:anywhere]">
        {AGENT_PROMPT}
      </p>
    </div>
  );
}
