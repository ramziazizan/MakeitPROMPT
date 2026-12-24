import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Trash2, X } from 'lucide-react';

export default function ApiKeyModal({ open, config, onClose, onSave, onClear }) {
  const dialogRef = useRef(null);
  const pointerDownOutsideRef = useRef(false);
  const [form, setForm] = useState(config);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setForm(config);
      setShowKey(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, config]);

  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const handlePointerDown = (e) => {
    const dialog = dialogRef.current;
    if (dialog) pointerDownOutsideRef.current = isOutside(e, dialog);
  };

  const handlePointerUp = (e) => {
    const dialog = dialogRef.current;
    if (!dialog || ('closedBy' in HTMLDialogElement.prototype)) return;
    if (pointerDownOutsideRef.current && isOutside(e, dialog)) {
      dialog.close();
    }
    pointerDownOutsideRef.current = false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  const handleClear = () => {
    onClear();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="api-settings-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="m-auto w-[min(92vw,30rem)] rounded-xl border border-[#3F4B56] bg-[#262F36] p-0 text-[#E6ECF2] shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-[#3F4B56] px-5 py-4">
        <div>
          <h1 id="api-settings-title" className="text-base font-semibold text-[#F5DEB3]">
            API Settings (BYOK)
          </h1>
          <p className="mt-0.5 text-xs text-[#93A3B0]">
            Key disimpan lokal di browser (`localStorage`), tidak dikirim ke server lain.
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Tutup modal"
          className="rounded-md p-1.5 text-[#93A3B0] transition hover:bg-[#2E3740] hover:text-[#E6ECF2]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 p-5">
        <fieldset>
          <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-[#93A3B0]">
            Provider LLM
          </legend>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, provider: 'gemini' }))}
              className={`rounded-md border px-3 py-2 text-xs font-medium transition ${
                form.provider === 'gemini'
                  ? 'border-[#F5DEB3] bg-[#F5DEB3]/15 text-[#F5DEB3]'
                  : 'border-[#3F4B56] bg-[#2E3740] text-[#B8C4CE] hover:border-[#52616E]'
              }`}
            >
              Google Gemini
            </button>
            <button
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, provider: 'openai' }))}
              className={`rounded-md border px-3 py-2 text-xs font-medium transition ${
                form.provider === 'openai'
                  ? 'border-[#F5DEB3] bg-[#F5DEB3]/15 text-[#F5DEB3]'
                  : 'border-[#3F4B56] bg-[#2E3740] text-[#B8C4CE] hover:border-[#52616E]'
              }`}
            >
              OpenAI-Compatible
            </button>
          </div>
        </fieldset>

        <div>
          <label htmlFor="api-key-input" className="mb-1.5 block text-xs font-medium text-[#C9D4DD]">
            API Key
          </label>
          <div className="relative">
            <input
              id="api-key-input"
              type={showKey ? 'text' : 'password'}
              autoFocus
              value={form.apiKey}
              onChange={(e) => setForm((prev) => ({ ...prev, apiKey: e.target.value }))}
              placeholder={form.provider === 'gemini' ? 'AIza...' : 'sk-...'}
              className="w-full rounded-md border border-[#3F4B56] bg-[#1E2429] py-2 pl-3 pr-10 font-mono text-xs text-[#E6ECF2] placeholder:text-[#667582] focus:border-[#F5DEB3] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowKey((prev) => !prev)}
              aria-label={showKey ? 'Sembunyikan API Key' : 'Tampilkan API Key'}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#93A3B0] hover:text-[#F5DEB3]"
            >
              {showKey ? (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
          {form.provider === 'gemini' && (
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#93A3B0]">
              Belum punya API key? Dapatkan gratis (Free Tier tanpa kartu kredit) di{' '}
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#F5DEB3] underline underline-offset-2 hover:text-[#EED199]"
              >
                Google AI Studio
              </a>
              .
            </p>
          )}
        </div>

        {form.provider === 'gemini' ? (
          <div>
            <label
              htmlFor="gemini-model-input"
              className="mb-1.5 block text-xs font-medium text-[#C9D4DD]"
            >
              Model Gemini
            </label>
            <input
              id="gemini-model-input"
              type="text"
              value={form.geminiModel}
              onChange={(e) => setForm((prev) => ({ ...prev, geminiModel: e.target.value }))}
              placeholder="gemini-2.5-flash"
              className="w-full rounded-md border border-[#3F4B56] bg-[#1E2429] px-3 py-2 font-mono text-xs text-[#E6ECF2] placeholder:text-[#667582] focus:border-[#F5DEB3] focus:outline-none"
            />
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <label
                htmlFor="openai-base-url"
                className="mb-1.5 block text-xs font-medium text-[#C9D4DD]"
              >
                Base URL
              </label>
              <input
                id="openai-base-url"
                type="url"
                value={form.openaiBaseUrl}
                onChange={(e) => setForm((prev) => ({ ...prev, openaiBaseUrl: e.target.value }))}
                placeholder="https://api.openai.com/v1"
                className="w-full rounded-md border border-[#3F4B56] bg-[#1E2429] px-3 py-2 font-mono text-xs text-[#E6ECF2] placeholder:text-[#667582] focus:border-[#F5DEB3] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="openai-model-input"
                className="mb-1.5 block text-xs font-medium text-[#C9D4DD]"
              >
                Nama Model
              </label>
              <input
                id="openai-model-input"
                type="text"
                value={form.openaiModel}
                onChange={(e) => setForm((prev) => ({ ...prev, openaiModel: e.target.value }))}
                placeholder="gpt-4o-mini"
                className="w-full rounded-md border border-[#3F4B56] bg-[#1E2429] px-3 py-2 font-mono text-xs text-[#E6ECF2] placeholder:text-[#667582] focus:border-[#F5DEB3] focus:outline-none"
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-[#3F4B56] pt-4">
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#3F4B56] px-3 py-1.5 text-xs font-medium text-[#B8C4CE] transition hover:border-red-400/50 hover:text-red-300"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hapus Key</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-md border border-[#3F4B56] px-3 py-1.5 text-xs font-medium text-[#C9D4DD] transition hover:bg-[#2E3740]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#F5DEB3] px-4 py-1.5 text-xs font-semibold text-[#1E2429] transition hover:bg-[#EED199]"
            >
              Simpan
            </button>
          </div>
        </div>
      </form>
    </dialog>
  );
}
