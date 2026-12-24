import { useState } from 'react';
import Header from './components/Header';
import ApiKeyModal from './components/ApiKeyModal';
import InputPanel, { FILE_OPTIONS } from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import { CODING_AGENTS } from './data/techOptions';
import {
  DEFAULT_CONFIG,
  STORAGE_KEY,
  generateSpecPack,
  loadApiConfig,
  saveApiConfig,
} from './services/llmService';

export default function App() {
  const [config, setConfig] = useState(() => loadApiConfig());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [idea, setIdea] = useState('');
  const [techStack, setTechStack] = useState([]);
  const [agent, setAgent] = useState(CODING_AGENTS[0].label);
  const [selectedFiles, setSelectedFiles] = useState(FILE_OPTIONS);

  const [outputFiles, setOutputFiles] = useState({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleSaveConfig = (nextConfig) => {
    const saved = saveApiConfig(nextConfig);
    setConfig(saved);
    setError('');
  };

  const handleClearConfig = () => {
    localStorage.removeItem(STORAGE_KEY);
    setConfig({ ...DEFAULT_CONFIG });
  };

  const handleToggleTech = (item) => {
    setTechStack((prev) =>
      prev.includes(item) ? prev.filter((t) => t !== item) : [...prev, item]
    );
  };

  const handleToggleFile = (file) => {
    setSelectedFiles((prev) => {
      if (prev.includes(file)) {
        if (prev.length === 1) return prev;
        return prev.filter((f) => f !== file);
      }
      return FILE_OPTIONS.filter((f) => prev.includes(f) || f === file);
    });
  };

  const handleGenerate = async () => {
    setError('');

    if (!config.apiKey.trim()) {
      setError('API Key belum diatur. Silakan buka "API Settings" untuk mengisi API Key Anda.');
      setIsSettingsOpen(true);
      return;
    }

    if (!idea.trim()) {
      setError('Tuliskan ide proyek mentah terlebih dahulu.');
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateSpecPack({
        config,
        idea,
        techStack,
        agent,
        selectedFiles,
      });
      setOutputFiles(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat memproses permintaan.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-dvh bg-[#1E2429] text-[#E6ECF2]">
      <Header config={config} onOpenSettings={() => setIsSettingsOpen(true)} />

      <main className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 p-4 sm:p-5 lg:grid-cols-2">
        <InputPanel
          idea={idea}
          onIdeaChange={setIdea}
          techStack={techStack}
          onToggleTech={handleToggleTech}
          agent={agent}
          onAgentChange={setAgent}
          selectedFiles={selectedFiles}
          onToggleFile={handleToggleFile}
          isGenerating={isGenerating}
          onGenerate={handleGenerate}
          error={error}
        />

        <OutputPanel
          generatedFiles={outputFiles}
          selectedFiles={selectedFiles}
          isLoading={isGenerating}
        />
      </main>

      <ApiKeyModal
        open={isSettingsOpen}
        config={config}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveConfig}
        onClear={handleClearConfig}
      />
    </div>
  );
}
