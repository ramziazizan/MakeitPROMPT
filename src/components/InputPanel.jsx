import { useState, useMemo } from 'react';
import {
  Loader2,
  Sparkles,
  Search,
  X,
  Layers,
  Bot,
  FileCode2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import {
  PROJECT_TYPES,
  TECH_CATEGORIES,
  ALL_TECH_ITEMS,
  CODING_AGENTS,
} from '../data/techOptions';

export const FILE_OPTIONS = ['prd.md', 'arsitektur.md', 'structure.md', 'AGENT.md'];

export default function InputPanel({
  idea,
  onIdeaChange,
  techStack,
  onToggleTech,
  agent,
  onAgentChange,
  selectedFiles,
  onToggleFile,
  isGenerating,
  onGenerate,
  error,
}) {
  const [activeCategory, setActiveCategory] = useState(TECH_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProjectType, setActiveProjectType] = useState(null);

  const handleSelectProjectType = (type) => {
    setActiveProjectType(type.id);
    type.defaultStack.forEach((item) => {
      if (!techStack.includes(item)) {
        onToggleTech(item);
      }
    });
  };

  const handleClearTech = () => {
    setActiveProjectType(null);
    [...techStack].forEach((item) => onToggleTech(item));
  };

  const filteredSearchItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_TECH_ITEMS.filter((item) => item.toLowerCase().includes(q));
  }, [searchQuery]);

  const currentCategoryData = useMemo(
    () => TECH_CATEGORIES.find((cat) => cat.id === activeCategory),
    [activeCategory]
  );

  return (
    <section
      aria-label="Konfigurasi input"
      className="flex flex-col rounded-xl border border-[#3F4B56] bg-[#2E3740] p-4 sm:p-5 lg:h-[calc(100dvh-6rem)] lg:overflow-y-auto"
    >
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#3F4B56] pb-3">
        <h2 className="text-sm font-semibold tracking-wide text-[#F5DEB3]">
          Input Spesifikasi
        </h2>
        <span className="font-mono text-[11px] text-[#93A3B0]">
          {techStack.length} stack · {selectedFiles.length} file
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5">
        {/* Raw Idea */}
        <div>
          <label
            htmlFor="project-idea"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#93A3B0]"
          >
            Ide Proyek Mentah
          </label>
          <textarea
            id="project-idea"
            rows={4}
            value={idea}
            onChange={(e) => onIdeaChange(e.target.value)}
            placeholder="Jelaskan ide aplikasi Anda secara singkat (tujuan, fitur utama, target pengguna)..."
            className="w-full resize-y rounded-lg border border-[#3F4B56] bg-[#1E2429] p-3 font-mono text-xs leading-relaxed text-[#E6ECF2] placeholder:text-[#667582] focus:border-[#F5DEB3] focus:outline-none"
          />
        </div>

        {/* Project Type Presets */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#93A3B0]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tipe Proyek (Preset)</span>
            </span>
            <span className="font-mono text-[11px] text-[#667582]">
              Auto-tambah stack
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {PROJECT_TYPES.map((type) => {
              const isActive = activeProjectType === type.id;
              const presetClass =
                'flex flex-col items-start rounded-lg border p-2.5 text-left transition ' +
                (isActive
                  ? 'border-[#F5DEB3] bg-[#F5DEB3]/15 text-[#F5DEB3]'
                  : 'border-[#3F4B56] bg-[#262F36] text-[#D8E1E8] hover:border-[#F5DEB3]/50 hover:bg-[#1E2429]');
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => handleSelectProjectType(type)}
                  className={presetClass}
                >
                  <span className="text-xs font-semibold leading-snug">
                    {type.label}
                  </span>
                  <span className="mt-0.5 text-[11px] leading-snug text-[#93A3B0]">
                    {type.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Tech Stack Bar */}
        <div className="rounded-lg border border-[#3F4B56] bg-[#262F36] p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-[#93A3B0]">
              Tech Stack Terpilih ({techStack.length})
            </span>
            {techStack.length > 0 && (
              <button
                type="button"
                onClick={handleClearTech}
                className="inline-flex items-center gap-1 rounded border border-[#3F4B56] bg-[#1E2429] px-2 py-0.5 text-[11px] font-medium text-[#C9D4DD] transition hover:border-red-400/50 hover:text-red-300"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
          {techStack.length === 0 ? (
            <p className="text-xs italic text-[#667582]">
              Belum ada tech stack dipilih. Pilih preset di atas atau cari di bawah.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {techStack.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-md bg-[#F5DEB3] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1E2429]"
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => onToggleTech(item)}
                    aria-label={'Hapus ' + item}
                    className="rounded p-0.5 text-[#1E2429]/80 transition hover:bg-[#1E2429]/15 hover:text-[#1E2429]"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Live Search Chip */}
        <div>
          <label
            htmlFor="tech-search"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#93A3B0]"
          >
            Cari Tech Stack Universal
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#667582]"
              aria-hidden="true"
            />
            <input
              id="tech-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari bahasa, framework, DB, cloud, IoT, AI..."
              className="w-full rounded-lg border border-[#3F4B56] bg-[#1E2429] py-2 pl-8 pr-8 text-xs text-[#E6ECF2] placeholder:text-[#667582] focus:border-[#F5DEB3] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#93A3B0] hover:text-[#F5DEB3]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {searchQuery.trim() !== '' && (
            <div className="mt-2 rounded-lg border border-[#3F4B56] bg-[#1E2429] p-2.5">
              {filteredSearchItems.length === 0 ? (
                <p className="text-xs text-[#667582]">
                  Tidak ada hasil untuk &quot;{searchQuery}&quot;.
                </p>
              ) : (
                <div className="flex max-h-36 flex-wrap gap-1.5 overflow-y-auto">
                  {filteredSearchItems.map((item) => {
                    const selected = techStack.includes(item);
                    const chipClass =
                      'rounded-md border px-2 py-1 font-mono text-[11px] transition ' +
                      (selected
                        ? 'border-[#F5DEB3] bg-[#F5DEB3] font-semibold text-[#1E2429]'
                        : 'border-[#3F4B56] bg-[#262F36] text-[#C9D4DD] hover:border-[#F5DEB3]/50 hover:text-[#F5DEB3]');
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => onToggleTech(item)}
                        className={chipClass}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Grouped Category Tabs */}
        <div>
          <div
            role="tablist"
            aria-label="Kategori teknologi"
            className="mb-2 flex gap-1.5 overflow-x-auto pb-1"
          >
            {TECH_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              const tabClass =
                'shrink-0 rounded-md border px-2.5 py-1 text-[11px] font-medium transition ' +
                (isActive
                  ? 'border-[#F5DEB3] bg-[#F5DEB3] font-semibold text-[#1E2429]'
                  : 'border-[#3F4B56] bg-[#262F36] text-[#B8C4CE] hover:border-[#F5DEB3]/50 hover:text-[#F5DEB3]');
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={tabClass}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {currentCategoryData && (
            <div className="space-y-3 rounded-lg border border-[#3F4B56] bg-[#1E2429] p-3">
              {currentCategoryData.groups.map((group) => (
                <div key={group.name}>
                  <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#93A3B0]">
                    {group.name}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => {
                      const selected = techStack.includes(item);
                      const chipClass =
                        'rounded-md border px-2 py-1 font-mono text-[11px] transition ' +
                        (selected
                          ? 'border-[#F5DEB3] bg-[#F5DEB3] font-semibold text-[#1E2429]'
                          : 'border-[#3F4B56] bg-[#262F36] text-[#C9D4DD] hover:border-[#F5DEB3]/50 hover:text-[#F5DEB3]');
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => onToggleTech(item)}
                          className={chipClass}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Coding Agent Selector */}
        <div>
          <label
            htmlFor="coding-agent"
            className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#93A3B0]"
          >
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Target AI Coding Agent</span>
          </label>
          <select
            id="coding-agent"
            value={agent}
            onChange={(e) => onAgentChange(e.target.value)}
            className="w-full rounded-lg border border-[#3F4B56] bg-[#1E2429] px-3 py-2 text-xs text-[#E6ECF2] focus:border-[#F5DEB3] focus:outline-none"
          >
            {CODING_AGENTS.map((item) => (
              <option key={item.id} value={item.label} className="bg-[#1E2429] text-[#E6ECF2]">
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {/* Output Files Selection */}
        <div>
          <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#93A3B0]">
            <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>File Output Spesifikasi</span>
          </span>
          <div className="grid grid-cols-2 gap-2">
            {FILE_OPTIONS.map((file) => {
              const checked = selectedFiles.includes(file);
              const fileLabelClass =
                'flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 font-mono text-xs transition ' +
                (checked
                  ? 'border-[#F5DEB3]/70 bg-[#F5DEB3]/10 text-[#F5DEB3]'
                  : 'border-[#3F4B56] bg-[#262F36] text-[#93A3B0] hover:border-[#52616E]');
              return (
                <label key={file} className={fileLabelClass}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleFile(file)}
                    className="h-3.5 w-3.5 accent-[#F5DEB3]"
                  />
                  <span>{file}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-400/40 bg-red-500/10 p-3 text-xs leading-relaxed text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Generate Button */}
        <button
          type="button"
          onClick={onGenerate}
          disabled={isGenerating}
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F5DEB3] px-4 py-2.5 text-sm font-semibold text-[#1E2429] transition hover:bg-[#EED199] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5DEB3] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Make It Prompt...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Make It Prompt!</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
