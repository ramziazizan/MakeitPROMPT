import { useEffect, useMemo, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  FileCode2,
  FileText,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { downloadSpecZip } from '../utils/exportZip';

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}

function LoadingSkeleton() {
  return (
    <div
      role="status"
      aria-label="Menyusun dokumentasi spesifikasi"
      className="flex h-full flex-col gap-5"
    >
      <div className="flex items-center gap-2.5 border-b border-[#3F4B56] pb-3 text-xs font-medium text-[#F5DEB3]">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        <span>Menyusun paket dokumentasi spesifikasi...</span>
      </div>

      <div className="space-y-2.5 border-b border-[#3F4B56] pb-4 animate-pulse">
        <div className="h-6 w-2/5 rounded bg-[#262F36]" />
        <div className="h-3.5 w-3/4 rounded bg-[#262F36]/80" />
      </div>

      <div className="space-y-2.5 animate-pulse">
        <div className="h-4 w-1/4 rounded bg-[#262F36]" />
        <div className="h-3 w-full rounded bg-[#262F36]/75" />
        <div className="h-3 w-11/12 rounded bg-[#262F36]/75" />
        <div className="h-3 w-4/5 rounded bg-[#262F36]/75" />
      </div>

      <div className="rounded-lg border border-[#3F4B56] bg-[#262F36]/40 p-4 space-y-2 animate-pulse">
        <div className="h-3 w-1/3 rounded bg-[#3F4B56]/70" />
        <div className="h-3 w-2/3 rounded bg-[#3F4B56]/55" />
        <div className="h-3 w-1/2 rounded bg-[#3F4B56]/55" />
        <div className="h-3 w-3/5 rounded bg-[#3F4B56]/45" />
      </div>
    </div>
  );
}

export default function OutputPanel({
  generatedFiles = {},
  selectedFiles = [],
  isLoading = false,
}) {
  const [activeFile, setActiveFile] = useState('');
  const [viewMode, setViewMode] = useState('preview');
  const [copyState, setCopyState] = useState('idle');
  const [liveMessage, setLiveMessage] = useState('');
  const [isZipping, setIsZipping] = useState(false);
  const [zipError, setZipError] = useState('');
  const timerRef = useRef(null);
  const lastMsgRef = useRef('');

  const fileNames = useMemo(() => {
    const safeFiles = generatedFiles && typeof generatedFiles === 'object' ? generatedFiles : {};
    const keys = Object.keys(safeFiles);
    if (keys.length === 0) return [];

    if (Array.isArray(selectedFiles) && selectedFiles.length > 0) {
      const ordered = selectedFiles.filter((name) => keys.includes(name));
      const extras = keys.filter((name) => !ordered.includes(name));
      return [...ordered, ...extras];
    }

    return keys;
  }, [generatedFiles, selectedFiles]);

  useEffect(() => {
    if (fileNames.length === 0) {
      if (activeFile !== '') setActiveFile('');
      return;
    }
    if (!fileNames.includes(activeFile)) {
      setActiveFile(fileNames[0]);
    }
  }, [fileNames, activeFile]);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const currentFile = fileNames.includes(activeFile) ? activeFile : fileNames[0] || '';
  const currentContent = currentFile ? generatedFiles?.[currentFile] || '' : '';
  const hasFiles = fileNames.length > 0;

  const announce = (msg, state) => {
    clearTimeout(timerRef.current);
    const nextMsg = msg === lastMsgRef.current ? `${msg}\u00A0` : msg;
    lastMsgRef.current = nextMsg;
    setCopyState(state);
    setLiveMessage('');
    requestAnimationFrame(() => setLiveMessage(nextMsg));
    timerRef.current = setTimeout(() => {
      setCopyState('idle');
      setLiveMessage('');
    }, 2000);
  };

  const handleCopy = async () => {
    if (!currentContent) return;
    try {
      await navigator.clipboard.writeText(currentContent);
      announce('Copied!', 'copied');
    } catch {
      if (legacyCopy(currentContent)) {
        announce('Copied!', 'copied');
      } else {
        announce('Copy failed', 'failed');
      }
    }
  };

  const handleDownloadZip = async () => {
    if (!hasFiles || isZipping || isLoading) return;
    setZipError('');
    setIsZipping(true);
    try {
      await downloadSpecZip(generatedFiles);
    } catch (err) {
      setZipError(err instanceof Error ? err.message : 'Gagal membuat file ZIP.');
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <section
      aria-label="Output spesifikasi Markdown"
      className="flex min-h-[520px] flex-col overflow-hidden rounded-xl border border-[#3F4B56] bg-[#262F36] lg:h-[calc(100dvh-6rem)]"
    >
      {/* Top Bar: Tabs + Controls */}
      <div className="flex flex-col gap-2 border-b border-[#3F4B56] bg-[#262F36] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E6ECF2]">
              Output Specs
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div
              role="group"
              aria-label="Mode tampilan"
              className="inline-flex rounded-md border border-[#3F4B56] bg-[#1E2429] p-0.5"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'preview'}
                onClick={() => setViewMode('preview')}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition ${
                  viewMode === 'preview'
                    ? 'bg-[#F5DEB3] font-semibold text-[#1E2429]'
                    : 'text-[#93A3B0] hover:text-[#E6ECF2]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'raw'}
                onClick={() => setViewMode('raw')}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-xs font-medium transition ${
                  viewMode === 'raw'
                    ? 'bg-[#F5DEB3] font-semibold text-[#1E2429]'
                    : 'text-[#93A3B0] hover:text-[#E6ECF2]'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Raw</span>
              </button>
            </div>

            <span className="relative inline-flex items-center">
              <button
                type="button"
                onClick={handleCopy}
                disabled={!currentContent || isLoading}
                aria-label={currentFile ? `Copy ${currentFile}` : 'Copy file aktif'}
                className="inline-flex min-h-[30px] items-center gap-1.5 rounded-md border border-[#3F4B56] bg-[#1E2429] px-2.5 py-1 text-xs font-medium text-[#E6ECF2] transition hover:border-[#F5DEB3]/60 hover:text-[#F5DEB3] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {copyState === 'copied' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {copyState === 'copied'
                    ? 'Copied!'
                    : copyState === 'failed'
                    ? 'Failed'
                    : 'Copy File'}
                </span>
              </button>
              <span className="sr-only" role="status">
                {liveMessage}
              </span>
            </span>

            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={!hasFiles || isZipping || isLoading}
              className="inline-flex min-h-[30px] items-center gap-1.5 rounded-md bg-[#F5DEB3] px-3 py-1 text-xs font-semibold text-[#1E2429] transition hover:bg-[#EED199] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isZipping ? 'Packing...' : 'Download ZIP'}</span>
            </button>
          </div>
        </div>

        {/* Horizontal Tab Bar */}
        <div
          role="tablist"
          aria-label="Daftar file dokumentasi"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {hasFiles ? (
            fileNames.map((name) => {
              const active = name === currentFile;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFile(name)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? 'border-[#F5DEB3] bg-[#F5DEB3] font-semibold text-[#1E2429]'
                      : 'border-[#3F4B56] bg-[#1E2429] text-[#B8C4CE] hover:border-[#F5DEB3]/50 hover:text-[#F5DEB3]'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{name}</span>
                </button>
              );
            })
          ) : (
            <div className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-[#3F4B56] px-3 py-1.5 font-mono text-xs text-[#667582]">
              <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Menunggu file spesifikasi...</span>
            </div>
          )}
        </div>

        {zipError && (
          <div
            role="alert"
            className="rounded-md border border-red-400/40 bg-red-500/10 px-3 py-1.5 text-xs text-red-200"
          >
            {zipError}
          </div>
        )}
      </div>

      {/* Editor / Preview Area */}
      <div className="flex-1 overflow-auto p-3 sm:p-4">
        <div className="min-h-full rounded-lg border border-[#3F4B56] bg-[#1E2429] p-4 sm:p-6">
          {isLoading ? (
            <LoadingSkeleton />
          ) : !currentContent ? (
            <div className="flex min-h-[340px] flex-col items-center justify-center gap-3 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#3F4B56] bg-[#262F36] text-[#F5DEB3]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="max-w-sm space-y-1">
                <p className="font-mono text-sm font-semibold text-[#E6ECF2]">
                  Belum Ada Output
                </p>
                <p className="text-xs leading-relaxed text-[#93A3B0]">
                  Tulis ide proyek di panel kiri, pilih tech stack serta file spesifikasi yang
                  diinginkan, lalu klik{' '}
                  <strong className="text-[#F5DEB3]">Generate Spec Pack</strong>.
                </p>
              </div>
            </div>
          ) : viewMode === 'preview' ? (
            <article className="markdown-preview max-w-none text-sm">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{currentContent}</ReactMarkdown>
            </article>
          ) : (
            <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#D8E1E8]">
              <code>{currentContent}</code>
            </pre>
          )}
        </div>
      </div>
    </section>
  );
}
