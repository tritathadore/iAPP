
import React, { useState, useCallback, useRef } from 'react';
import { fileToBase64 } from '../utils/fileUtils';
import { editImage } from '../services/geminiService';

interface ImageEditorProps {
  setLoading: (isLoading: boolean) => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ setLoading }) => {
  const [originalImage, setOriginalImage] = useState<{ file: File; url: string } | null>(null);
  const [editedImageUrl, setEditedImageUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setOriginalImage({ file, url: URL.createObjectURL(file) });
      setEditedImageUrl(null);
      setError(null);
    }
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!originalImage || !prompt.trim()) {
      setError('Please select an image and provide an editing prompt.');
      return;
    }

    setLoading(true);
    setError(null);
    setEditedImageUrl(null);

    try {
      const base64Image = await fileToBase64(originalImage.file);
      const editedBase64 = await editImage(base64Image, originalImage.file.type, prompt);
      setEditedImageUrl(`data:image/png;base64,${editedBase64}`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [originalImage, prompt, setLoading]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-shrink-0 mb-4">
        <h2 className="font-orbitron text-2xl text-sky-300 neon-text">Vision Core: Image Synthesis</h2>
        <p className="text-slate-400">Upload an image and describe the desired transformation.</p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto pr-2">
        <div className="flex flex-col items-center justify-center glass-pane p-4 rounded-lg">
          <h3 className="font-orbitron text-lg text-slate-300 mb-2">ORIGINAL</h3>
          {originalImage ? (
            <img src={originalImage.url} alt="Original" className="max-h-80 w-auto object-contain rounded-md" />
          ) : (
            <div className="h-80 w-full border-2 border-dashed border-slate-600 rounded-md flex items-center justify-center text-slate-500">
              Awaiting image upload...
            </div>
          )}
        </div>
        <div className="flex flex-col items-center justify-center glass-pane p-4 rounded-lg">
          <h3 className="font-orbitron text-lg text-slate-300 mb-2">SYNTHESIZED</h3>
          {editedImageUrl ? (
            <img src={editedImageUrl} alt="Edited" className="max-h-80 w-auto object-contain rounded-md" />
          ) : (
            <div className="h-80 w-full border-2 border-dashed border-slate-600 rounded-md flex items-center justify-center text-slate-500">
              Awaiting synthesis...
            </div>
          )}
        </div>
      </div>
      
      {error && <p className="text-red-400 text-center mt-2">{error}</p>}

      <div className="mt-4 flex flex-col sm:flex-row items-center gap-2">
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/webp"
            className="hidden"
        />
        <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-full sm:w-auto font-semibold bg-slate-700 text-sky-300 px-4 py-2 rounded-lg hover:bg-slate-600 transition-colors duration-300"
        >
            {originalImage ? 'Change Image' : 'Upload Image'}
        </button>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., 'Add a retro filter', 'Make it look like a watercolor painting'"
          className="flex-1 w-full bg-slate-800/50 border border-sky-400/30 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400/75 transition-all duration-300 input-glow"
        />
        <button
          onClick={handleSubmit}
          disabled={!originalImage || !prompt}
          className="w-full sm:w-auto bg-sky-500 text-slate-900 font-bold px-4 py-2 rounded-lg hover:bg-sky-400 transition-colors duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed"
        >
          Generate
        </button>
      </div>
    </div>
  );
};

export default ImageEditor;
