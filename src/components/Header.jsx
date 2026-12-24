import { KeyRound, Settings, Terminal } from 'lucide-react';

export default function Header({ config, onOpenSettings }) {
  const hasKey = Boolean(config?.apiKey?.trim());
  const providerLabel = config?.provider === 'openai' ? 'OpenAI-compat' : 'Gemini';

  return (
    <header className="sticky top-0 z-20 border-b border-[#3F4B56] bg-[#1E2429]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#F5DEB3]/40 bg-[#2E3740] text-[#F5DEB3]">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="truncate font-mono text-base font-semibold tracking-tight text-[#F5DEB3]">
              MakeitPROMPT
            </span>
            <span className="hidden text-xs text-[#93A3B0] sm:inline">
              Spec &amp; Prompt Compiler
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div
            className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:flex ${
              hasKey
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-[#F5DEB3]/30 bg-[#2E3740] text-[#F5DEB3]'
            }`}
            title={hasKey ? `Terhubung ke ${providerLabel}` : 'API Key belum diatur — klik API Settings'}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                hasKey ? 'bg-emerald-400' : 'bg-[#F5DEB3]'
              }`}
              aria-hidden="true"
            />
            {hasKey ? `API Key Ready · ${providerLabel}` : 'No API Key'}
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#3F4B56] bg-[#2E3740] px-3 py-1.5 text-xs font-medium text-[#E6ECF2] transition hover:border-[#F5DEB3]/60 hover:text-[#F5DEB3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5DEB3]"
          >
            {hasKey ? (
              <Settings className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <KeyRound className="h-3.5 w-3.5 text-[#F5DEB3]" aria-hidden="true" />
            )}
            <span>API Settings</span>
          </button>
        </div>
      </div>
    </header>
  );
}
