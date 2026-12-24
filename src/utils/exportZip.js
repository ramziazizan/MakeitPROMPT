import JSZip from 'jszip';
import { saveAs } from 'file-saver';

function sanitizeProjectName(projectName) {
  const cleaned = String(projectName || 'makeitprompt-specs')
    .trim()
    .replace(/\.zip$/i, '')
    .replace(/[<>:"/\\|?*\x00-\x1F]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  return cleaned || 'makeitprompt-specs';
}

export async function downloadSpecZip(filesMap, projectName = 'makeitprompt-specs') {
  if (!filesMap || typeof filesMap !== 'object') {
    throw new Error('Data file tidak valid untuk diunduh.');
  }

  const entries = Object.entries(filesMap).filter(
    ([name, content]) =>
      typeof name === 'string' &&
      name.trim().length > 0 &&
      typeof content === 'string' &&
      content.trim().length > 0
  );

  if (entries.length === 0) {
    throw new Error('Tidak ada file untuk diunduh.');
  }

  const zip = new JSZip();

  for (const [filename, content] of entries) {
    zip.file(filename, content);
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, `${sanitizeProjectName(projectName)}.zip`);
}
