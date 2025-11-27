import React, { useState, useRef, useEffect } from 'react';
import Cropper, { ReactCropperElement } from 'react-cropper';
// Cropper's CSS is required for proper UI and functionality
import 'cropperjs/dist/cropper.css';
import { Upload, Download, Grid, Trash2, Camera, Scissors, Check, Info } from 'lucide-react';
import { TRANSLATIONS, PHOTO_PRESETS } from './constants';
import { Language } from './types';
import LanguageSelector from './components/LanguageSelector';
import { generatePrintableSheet, downloadImage } from './services/imageService';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('zh-TW');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('2inch-head');
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [croppedDataUrl, setCroppedDataUrl] = useState<string | null>(null);
  const [isGeneratingSheet, setIsGeneratingSheet] = useState(false);
  const [showCutLines, setShowCutLines] = useState(false);
  
  const cropperRef = useRef<ReactCropperElement>(null);

  const t = TRANSLATIONS[lang];
  const selectedPreset = PHOTO_PRESETS.find((p) => p.id === selectedPresetId) || PHOTO_PRESETS[1];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const files = e.target.files;
    if (files && files.length > 0) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result as string);
        setCroppedDataUrl(null);
      };
      reader.readAsDataURL(files[0]);
    }
    e.target.value = '';
  };

  const handleCrop = () => {
    // Cast to any to avoid "Property 'getCroppedCanvas' does not exist" error
    const cropper: any = cropperRef.current?.cropper;
    if (cropper) {
      // Use maximum resolution for the crop
      const canvas = cropper.getCroppedCanvas({
        imageSmoothingEnabled: true,
        imageSmoothingQuality: 'high',
      });
      setCroppedDataUrl(canvas.toDataURL());
    }
  };

  const handleDownloadSingle = () => {
    if (croppedDataUrl) {
      downloadImage(croppedDataUrl, `id-photo-${selectedPreset.id}.png`);
    }
  };

  const handleDownloadSheet = async () => {
    if (croppedDataUrl) {
      setIsGeneratingSheet(true);
      // Small delay to allow UI to show processing state
      setTimeout(async () => {
        try {
          const sheetUrl = await generatePrintableSheet(croppedDataUrl, selectedPreset, showCutLines);
          downloadImage(sheetUrl, `printable-sheet-4x6-${selectedPreset.id}.jpg`);
        } catch (error) {
          console.error("Error generating sheet", error);
          alert("Generation failed. Please try a different image.");
        } finally {
          setIsGeneratingSheet(false);
        }
      }, 50);
    }
  };

  const handleReset = () => {
    setImageSrc(null);
    setCroppedDataUrl(null);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100">
      
      {/* Minimalist Header */}
      <nav className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-sm">
              <Camera size={18} strokeWidth={2.5} />
            </div>
            <span className="font-semibold text-lg tracking-tight text-gray-900">{t.title}</span>
          </div>
          <LanguageSelector currentLang={lang} onLanguageChange={setLang} />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        
        {/* Instructions - Clean Gray Box */}
        <div className="bg-gray-50 rounded-xl p-6 mb-10 border border-gray-100">
          <div className="flex flex-col md:flex-row gap-6 text-sm text-gray-600">
            <div className="flex-1 flex gap-3">
               <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-bold mt-0.5">1</span>
               <p>{t.instructions.step1}</p>
            </div>
            <div className="flex-1 flex gap-3">
               <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-bold mt-0.5">2</span>
               <p>{t.instructions.step2}</p>
            </div>
            <div className="flex-1 flex gap-3">
               <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-bold mt-0.5">3</span>
               <p>{t.instructions.step3}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Presets */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                Size / Format
              </label>
              <div className="space-y-2">
                {PHOTO_PRESETS.map((preset) => (
                  <label
                    key={preset.id}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all border ${
                      selectedPresetId === preset.id
                        ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600 ring-opacity-10'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="preset"
                      value={preset.id}
                      checked={selectedPresetId === preset.id}
                      onChange={(e) => {
                        setSelectedPresetId(e.target.value);
                        // Cast to any to avoid "setAspectRatio does not exist" error
                        const cropper: any = cropperRef.current?.cropper;
                        if(cropper) {
                          cropper.setAspectRatio(preset.aspectRatio);
                        }
                      }}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center mr-3 transition-colors ${selectedPresetId === preset.id ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}>
                      {selectedPresetId === preset.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                    <div>
                      <span className={`block text-sm font-medium ${selectedPresetId === preset.id ? 'text-blue-900' : 'text-gray-900'}`}>
                        {t.presets[preset.nameKey]}
                      </span>
                      <span className="block text-xs text-gray-500 mt-0.5">
                        {preset.widthMm} × {preset.heightMm} mm
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Actions Panel */}
            {imageSrc ? (
               <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-900">Preview</h3>
                    <button onClick={handleReset} className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1 transition-colors">
                      <Trash2 size={12} /> {t.actions.changeImage}
                    </button>
                  </div>
                  
                  {/* Small Preview */}
                  <div className="flex justify-center bg-gray-50 py-4 rounded-lg border border-gray-100 border-dashed">
                      <div 
                        className="overflow-hidden bg-white shadow-sm ring-1 ring-gray-900/5"
                        style={{ 
                          width: '100px', 
                          height: `${100 / selectedPreset.aspectRatio}px` 
                        }}
                      >
                        <div className="img-preview w-full h-full bg-cover" />
                      </div>
                  </div>

                  {/* Cut Lines Toggle */}
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="cutLines" 
                      checked={showCutLines} 
                      onChange={(e) => setShowCutLines(e.target.checked)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                    />
                    <label htmlFor="cutLines" className="text-sm text-gray-700 cursor-pointer select-none">
                      {t.actions.cutLines}
                    </label>
                  </div>

                  {/* Buttons */}
                  <div className="space-y-3 pt-2">
                    <button
                      onClick={handleDownloadSingle}
                      className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white py-2.5 px-4 rounded-lg text-sm font-medium transition-all shadow-sm active:scale-[0.98]"
                    >
                      <Download size={16} />
                      {t.actions.downloadSingle}
                    </button>
                    
                    <button
                      onClick={handleDownloadSheet}
                      disabled={isGeneratingSheet}
                      className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-lg text-sm font-medium transition-all shadow-sm shadow-blue-200 active:scale-[0.98] disabled:opacity-70"
                    >
                       {isGeneratingSheet ? (
                         <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                       ) : (
                         <Grid size={16} />
                       )}
                       {isGeneratingSheet ? t.actions.generating : t.actions.downloadSheet}
                    </button>
                  </div>
               </div>
            ) : (
              <div className="relative border border-gray-200 hover:border-blue-400 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-all bg-gray-50/50 hover:bg-blue-50/30 cursor-pointer h-52 group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
                  <Upload size={20} className="text-blue-600" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900">{t.actions.upload}</h3>
                <p className="text-xs text-gray-400 mt-1">JPG, PNG</p>
              </div>
            )}
          </div>

          {/* Right Column: Editor */}
          <div className="lg:col-span-8">
             {imageSrc ? (
               <div className="bg-white rounded-xl shadow-lg shadow-gray-200/50 overflow-hidden border border-gray-100 relative">
                 {/* Cast props to any to avoid TypeScript errors regarding aspectRatio and other options */}
                 <Cropper
                   src={imageSrc}
                   style={{ height: '500px', width: '100%' }}
                   ref={cropperRef}
                   {...({
                     aspectRatio: selectedPreset.aspectRatio,
                     guides: true,
                     viewMode: 1,
                     dragMode: "move",
                     scalable: true,
                     cropBoxMovable: true,
                     cropBoxResizable: true,
                     preview: ".img-preview",
                     background: false,
                     responsive: true,
                     autoCropArea: 0.9,
                     checkOrientation: false,
                     ready: handleCrop,
                     cropend: handleCrop,
                     zoomTo: 0.5
                   } as any)}
                 />
                 <div className="absolute bottom-4 right-4 z-10 bg-white/90 backdrop-blur border border-gray-200 px-3 py-1.5 rounded-md text-xs font-mono text-gray-600 shadow-sm pointer-events-none">
                   Preset: {selectedPreset.widthMm}mm × {selectedPreset.heightMm}mm
                 </div>
               </div>
             ) : (
               <div className="h-[500px] bg-gray-50 rounded-xl border border-gray-200 flex flex-col items-center justify-center text-gray-400">
                 <Camera size={48} className="text-gray-200 mb-4" />
                 <p className="text-sm font-medium text-gray-400">Preview Area</p>
               </div>
             )}
          </div>

        </div>
      </main>

      <footer className="mt-12 py-8 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-gray-400 text-xs tracking-wide">
            {t.footer}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;