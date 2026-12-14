

import React, { useRef, useState } from 'react';
// FIX: Import the CameraLens type.
import type { StudioConfig, AspectRatio, OutputFormat, Quality, UploadedFile, Concept, Preset, EditorAspectRatio, CameraAngle, CameraLens, HairStyleToggles } from '../types';
import {
  CameraIcon, MoonIcon, SunIcon, GlobeIcon, HistoryIcon, WandIcon, StarIcon, LightbulbIcon, UserIcon, DnaIcon, TshirtIcon, TrashIcon, SparklesIcon, ChevronDownIcon, MagnifyingGlassIcon, ScissorsIcon, MagicWandIcon, RocketIcon, PencilSquareIcon, FaceSmileIcon, PlusIcon, MinusIcon, ClipboardIcon, CheckIcon,
  // FIX: Added missing UploadIcon and PencilIcon imports
  UploadIcon, PencilIcon
} from './icons';

type ActiveTab = 'studio' | 'analyzer' | 'extractor' | 'remover' | 'enhancer' | 'editor' | 'hair';

interface SidebarProps {
  config: StudioConfig;
  setConfig: React.Dispatch<React.SetStateAction<StudioConfig>>;
  onGenerate: () => void;
  isLoading: boolean;
  theme: 'light' | 'dark';
  setTheme: React.Dispatch<React.SetStateAction<'light' | 'dark'>>;
  characterImages: (UploadedFile | null)[];
  sketchImages: UploadedFile[];
  contextImage: UploadedFile | null;
  handleFileSelect: (files: FileList | null, type: 'character' | 'sketch' | 'context', index?: number) => void;
  removeImage: (index: number, type: 'character' | 'sketch' | 'context') => void;
  addCharacterSlot: () => void;
  onReset: () => void;
  concepts: Concept[];
  onApplyPreset: (preset: Preset) => void;
  isPostProcessingDisabled: boolean;
  activeTab: ActiveTab;
  setActiveTab: React.Dispatch<React.SetStateAction<ActiveTab>>;
  analysisImage: UploadedFile | null;
  handleAnalysisFileSelect: (files: FileList | null) => void;
  removeAnalysisImage: () => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  onAnalysisReset: () => void;
  // FIX: Add analysisResult to SidebarProps
  analysisResult: string | null;
  onGeneratePrompt: () => void; // New prop
  generatedJsonPrompt: string | null; // New prop
  isGeneratingPrompt: boolean; // New prop
  // Extractor Props
  extractorImage: UploadedFile | null;
  handleExtractorFileSelect: (files: FileList | null) => void;
  removeExtractorImage: () => void;
  onExtract: () => void;
  isExtracting: boolean;
  onExtractorReset: () => void;
  extractorDescription: string;
  setExtractorDescription: React.Dispatch<React.SetStateAction<string>>;
  extractorStyle: 'Trải phẳng' | 'Treo trên móc' | 'Manocanh Vô hình';
  setExtractorStyle: React.Dispatch<React.SetStateAction<'Trải phẳng' | 'Treo trên móc' | 'Manocanh Vô hình'>>;
  // Remover Props
  removerImage: UploadedFile | null;
  handleRemoverFileSelect: (files: FileList | null) => void;
  removeRemoverImage: () => void;
  onProcessRemover: () => void;
  isRemoving: boolean;
  onRemoverReset: () => void;
  removerEditMode: 'watermark' | 'object';
  setRemoverEditMode: React.Dispatch<React.SetStateAction<'watermark' | 'object'>>;
  removerObjectRemovalMode: 'mask' | 'prompt';
  setRemoverObjectRemovalMode: React.Dispatch<React.SetStateAction<'mask' | 'prompt'>>;
  removerObjectPrompt: string;
  setRemoverObjectPrompt: React.Dispatch<React.SetStateAction<string>>;
  removerLoadingMessage: string; // FIX: Add removerLoadingMessage to props
  // Enhancer Props
  enhancerImage: UploadedFile | null;
  handleEnhancerFileSelect: (files: FileList | null) => void;
  onEnhancerReset: () => void;
  onEnhance: () => void;
  isEnhancing: boolean;
  enhancerTask: 'enhance' | 'color' | 'studio' | 'natural' | 'skin';
  setEnhancerTask: React.Dispatch<React.SetStateAction<'enhance' | 'color' | 'studio' | 'natural' | 'skin'>>;
  enhancerQuality: '2K' | '4K' | '8K' | '10K';
  setEnhancerQuality: React.Dispatch<React.SetStateAction<'2K' | '4K' | '8K' | '10K'>>;
  enhancerStyle: 'natural' | 'cinematic' | 'studio' | 'soft' | 'landscape';
  setEnhancerStyle: React.Dispatch<React.SetStateAction<'natural' | 'cinematic' | 'studio' | 'soft' | 'landscape'>>;
  enhancerPrompt: string;
  onGenerateEnhancerPrompt: () => void;
  // Editor Props
  editorImage: UploadedFile | null;
  handleEditorFileSelect: (files: FileList | null) => void;
  removeEditorImage: () => void;
  onEditImage: () => void;
  isEditing: boolean;
  onEditorReset: () => void;
  editorPrompt: string;
  setEditorPrompt: React.Dispatch<React.SetStateAction<string>>;
  editorAccessoryImages: UploadedFile[];
  handleEditorAccessoryFileSelect: (files: FileList | null) => void;
  removeEditorAccessoryImage: (index: number) => void;
  editorAspectRatio: EditorAspectRatio;
  setEditorAspectRatio: React.Dispatch<React.SetStateAction<EditorAspectRatio>>;
  // Angle Props
  angles: CameraAngle[];
  onApplyAngle: (angle: CameraAngle) => void;
  activePresetName: string | null;
  activeAngleName: string | null;
  // Hair Style Props
  hairStyleImage: UploadedFile | null;
  handleHairStyleFileSelect: (files: FileList | null) => void;
  removeHairStyleImage: () => void;
  hairRefImage: UploadedFile | null;
  handleHairRefFileSelect: (files: FileList | null) => void;
  removeHairRefImage: () => void;
  hairPreset: string;
  setHairPreset: React.Dispatch<React.SetStateAction<string>>;
  hairColor: string;
  setHairColor: React.Dispatch<React.SetStateAction<string>>;
  hairGeneralPrompt: string;
  setHairGeneralPrompt: React.Dispatch<React.SetStateAction<string>>; // Changed to React.Dispatch<React.SetStateAction<string>>
  hairToggles: HairStyleToggles;
  setHairToggles: React.Dispatch<React.SetStateAction<HairStyleToggles>>;
  hairIntensity: number;
  setHairIntensity: React.Dispatch<React.SetStateAction<number>>;
  onHairStyle: () => void;
  isChangingHair: boolean;
  onHairStyleReset: () => void;
  // FIX: Add missing props for camera lenses.
  cameraLenses: CameraLens[];
  selectedCameraLens: CameraLens | null;
  onSelectCameraLens: (lens: CameraLens) => void;
  // Golden Border Props
  showGoldenBorder: boolean;
  setShowGoldenBorder: React.Dispatch<React.SetStateAction<boolean>>;
}

const Section: React.FC<{ icon: React.ReactNode; title: string; subtitle?: string; children: React.ReactNode; }> = ({ icon, title, subtitle, children }) => (
  <div className="mb-6">
    <div className="flex items-center gap-3 mb-4">
      <div className="text-blue-500 dark:text-blue-400">{icon}</div>
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{title}</h2>
      {subtitle && <span className="text-sm text-gray-500">{subtitle}</span>}
    </div>
    <div className="space-y-4">{children}</div>
  </div>
);

const ImageUpload: React.FC<{ text: string; onFileSelect: (files: FileList | null) => void; multiple?: boolean }> = ({ text, onFileSelect, multiple = false }) => {
    const inputRef = useRef<HTMLInputElement>(null);
    return (
        <>
            <input
                type="file"
                ref={inputRef}
                multiple={multiple}
                accept="image/png, image/jpeg, image/webp"
                onChange={(e) => onFileSelect(e.target.files)}
                className="hidden"
            />
            <div 
                onClick={() => inputRef.current?.click()}
                className="flex items-center justify-center w-full p-4 text-center bg-gray-100 border-2 border-dashed rounded-lg cursor-pointer border-gray-400 dark:bg-gray-800 dark:border-gray-600 hover:border-blue-500 hover:bg-gray-200 dark:hover:bg-gray-700"
            >
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{text}</span>
            </div>
        </>
    );
};

const ImagePreview: React.FC<{ file: UploadedFile; onRemove: () => void }> = ({ file, onRemove }) => (
    <div className="relative aspect-square">
        <img src={file.dataUrl} alt={file.name} className="object-cover w-full h-full rounded-lg" />
        <button
            onClick={onRemove}
            className="absolute top-1 right-1 p-0.5 bg-black/50 text-white rounded-full hover:bg-black/80 transition-colors"
            aria-label="Remove image"
        >
            <TrashIcon className="w-4 h-4" />
        </button>
    </div>
);


const Switch: React.FC<{ checked: boolean; onChange: (checked: boolean) => void; }> = ({ checked, onChange }) => (
    <button
        type="button"
        className={`${checked ? 'bg-blue-600' : 'bg-gray-400 dark:bg-gray-600'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800`}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
    >
        <span
            aria-hidden="true"
            className={`${checked ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
        />
    </button>);


const ToggleButtonGroup = <T extends string,>({ label, options, selected, onSelect }: { label: string, options: T[], selected: T, onSelect: (value: T) => void }) => (
    <div>
        <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-300">{label}</label>
        <div className="grid grid-cols-4 gap-2">
            {options.map(option => (
                <button
                    key={option}
                    onClick={() => onSelect(option)}
                    className={`px-3 py-2 text-sm rounded-md transition-colors ${selected === option ? 'bg-blue-600 text-white font-semibold' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}
                >
                    {option}
                </button>
            ))}
        </div>
    </div>
);

const ConceptAccordion: React.FC<{
    concept: Concept;
    onApplyPreset: (preset: Preset) => void;
    disabled: boolean;
    activePresetName: string | null;
}> = ({ concept, onApplyPreset, disabled, activePresetName }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-3 text-left"
                aria-expanded={isOpen}
                aria-controls={`concept-presets-${concept.concept_name.replace(/\s+/g, '-')}`}
            >
                <div>
                    <h3 className="font-semibold text-base text-gray-900 dark:text-white">{concept.concept_name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{concept.category}</p>
                </div>
                <ChevronDownIcon className={`w-5 h-5 text-gray-500 dark:text-gray-400 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div id={`concept-presets-${concept.concept_name.replace(/\s+/g, '-')}`} className="p-3 pt-0">
                    <div className="overflow-y-auto max-h-48 pr-2">
                        <div className="grid grid-cols-1 gap-y-0">
                            {concept.presets.map((preset, index) => (
                                <button
                                    key={preset.name}
                                    onClick={() => onApplyPreset(preset)}
                                    disabled={disabled}
                                    className={`w-full text-left py-1 text-sm rounded-md transition-colors
                                        ${activePresetName === preset.name
                                            ? 'text-blue-400 font-bold cursor-wait'
                                            : 'text-amber-500 dark:text-amber-400 hover:text-white font-medium'
                                        }
                                        ${disabled && activePresetName !== preset.name ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
                                    `}
                                >
                                    {index + 1}. {preset.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const PostProcessingPanel: React.FC<{
    concepts: Concept[];
    onApplyPreset: (preset: Preset) => void;
    disabled: boolean;
    activePresetName: string | null;
}> = ({ concepts, onApplyPreset, disabled, activePresetName }) => {
    return (
        <div className="bg-white dark:bg-gray-900/70 rounded-xl border border-gray-300 dark:border-gray-700 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-4">
                <SparklesIcon className="w-6 h-6 text-purple-500 dark:text-purple-400" />
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Tạo hậu kì: Concept</h2>
            </div>
            {/* Added responsive max-height and overflow-y-auto for mobile */}
            <div className="grid grid-cols-2 gap-1 md:max-h-full max-h-[240px] overflow-y-auto pr-2"> 
                {concepts.map(concept => (
                    <ConceptAccordion
                        key={concept.concept_name}
                        concept={concept}
                        onApplyPreset={onApplyPreset}
                        disabled={disabled}
                        activePresetName={activePresetName}
                    />
                ))}
            </div>
        </div>
    );
};

const CameraAnglePanel: React.FC<{
    angles: CameraAngle[];
    onApplyAngle: (angle: CameraAngle) => void;
    disabled: boolean;
    activeAngleName: string | null;
}> = ({ angles, onApplyAngle, disabled, activeAngleName }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="bg-white dark:bg-gray-900/70 rounded-xl border border-gray-300 dark:border-gray-700 p-4 backdrop-blur-sm">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left mb-4"
                aria-expanded={isOpen}
            >
                <div className="flex items-center gap-3">
                    <CameraIcon className="w-6 h-6 text-green-500 dark:text-green-400" />
                    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Góc Chụp Hậu Kỳ</h2>
                </div>
                <ChevronDownIcon className={`w-5 h-5 text-gray-500 dark:text-gray-400 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="overflow-y-auto max-h-32 pr-2 grid grid-cols-2 gap-y-0 gap-x-4">
                    {angles.map(angle => (
                        <button
                            key={angle.name}
                            onClick={() => onApplyAngle(angle)}
                            disabled={disabled}
                            className={`w-full text-left py-1 text-sm rounded-md transition-colors
                                ${activeAngleName === angle.name
                                    ? 'text-blue-400 font-bold cursor-wait'
                                    : 'text-amber-500 dark:text-amber-400 hover:text-white font-medium'
                                }
                                ${disabled && activeAngleName !== angle.name ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
                            `}
                        >
                            {angle.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

const ExtractorStyleChips = ({ selected, onSelect }: { selected: string, onSelect: (value: any) => void }) => {
    const options = ['Trải phẳng', 'Treo trên móc', 'Manocanh Vô hình'];
    return (
        <div className="flex flex-wrap gap-2">
            {options.map(option => (
                <button
                    key={option}
                    onClick={() => onSelect(option)}
                    className={`px-4 py-2 text-sm rounded-full transition-colors font-medium ${selected === option ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}
                >
                    {option}
                </button>
            ))}
        </div>
    );
};

const AspectRatioSelector: React.FC<{
    label: string;
    options: string[];
    selected: string;
    onSelect: (value: any) => void;
}> = ({ label, options, selected, onSelect }) => (
    <div>
        <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-300">{label}</label>
        <select
            value={selected}
            onChange={(e) => onSelect(e.target.value)}
            className="w-full p-2.5 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
        >
            {options.map(option => (
                <option key={option} value={option}>{option}</option>
            ))}
        </select>
    </div>
);

const LoadingIndicator: React.FC<{ text: string; className?: string; progressColor?: string }> = ({ text, className, progressColor = 'bg-blue-500' }) => (
  <div className={`flex flex-col items-center gap-2 p-4 ${className}`}>
    <span className="text-xl font-semibold text-gray-700 dark:text-gray-300">{text}</span>
    <div className="w-24 h-1.5 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
      <div className={`h-full ${progressColor} animate-progress-indeterminate rounded-full`}></div>
    </div>
  </div>
);


export function Sidebar({
    config, setConfig, onGenerate, isLoading, theme, setTheme,
    characterImages, sketchImages, contextImage, handleFileSelect, removeImage, addCharacterSlot,
    onReset, concepts, onApplyPreset, isPostProcessingDisabled, activeTab, setActiveTab,
    analysisImage, handleAnalysisFileSelect, removeAnalysisImage, onAnalyze, isAnalyzing, onAnalysisReset,
    // FIX: Destructure analysisResult from props
    analysisResult,
    onGeneratePrompt, generatedJsonPrompt, isGeneratingPrompt,
    extractorImage, handleExtractorFileSelect, removeExtractorImage, onExtract,
    isExtracting, onExtractorReset, extractorDescription, setExtractorDescription,
    extractorStyle, setExtractorStyle,
    removerImage, handleRemoverFileSelect, removeRemoverImage, onProcessRemover, isRemoving,
    onRemoverReset, removerEditMode, setRemoverEditMode, removerObjectRemovalMode,
    setRemoverObjectRemovalMode, removerObjectPrompt, setRemoverObjectPrompt, removerLoadingMessage, // FIX: Destructure removerLoadingMessage
    enhancerImage, handleEnhancerFileSelect, onEnhancerReset, onEnhance, isEnhancing,
    enhancerTask, setEnhancerTask, enhancerQuality, setEnhancerQuality, enhancerStyle,
    setEnhancerStyle, enhancerPrompt, onGenerateEnhancerPrompt,
    editorImage, handleEditorFileSelect, removeEditorImage, onEditImage, isEditing,
    onEditorReset, editorPrompt, setEditorPrompt, editorAccessoryImages,
    handleEditorAccessoryFileSelect, removeEditorAccessoryImage, editorAspectRatio, setEditorAspectRatio,
    angles, onApplyAngle, activePresetName, activeAngleName,
    hairStyleImage, handleHairStyleFileSelect, removeHairStyleImage, hairRefImage, handleHairRefFileSelect,
    removeHairRefImage, hairPreset, setHairPreset, hairColor, setHairColor, hairGeneralPrompt,
    setHairGeneralPrompt, hairToggles, setHairToggles, hairIntensity, setHairIntensity, onHairStyle,
    isChangingHair, onHairStyleReset,
    showGoldenBorder, setShowGoldenBorder
}: SidebarProps) {
  
  const updateConfig = <K extends keyof StudioConfig,>(key: K, value: StudioConfig[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const NavButton: React.FC<{ tabName: ActiveTab; children: React.ReactNode; }> = ({ tabName, children }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`flex-1 flex flex-col items-center gap-2 p-2 text-xs transition-colors ${
        activeTab === tabName
          ? 'text-blue-600 border-b-2 border-blue-600 dark:text-blue-400 dark:border-blue-400'
          : 'text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'
      }`}
    >
      {children}
    </button>
  );

  const [isCopiedJsonPrompt, setIsCopiedJsonPrompt] = useState(false);

  const handleCopyJsonPrompt = () => {
      if (!generatedJsonPrompt) return;
      navigator.clipboard.writeText(generatedJsonPrompt).then(() => {
          setIsCopiedJsonPrompt(true);
          setTimeout(() => setIsCopiedJsonPrompt(false), 2000);
      });
  };

  return (
    <aside className="w-full md:w-[440px] md:h-screen flex-shrink-0 bg-gray-100 dark:bg-[#1F2937] text-gray-800 dark:text-gray-300 flex flex-col p-4 overflow-y-auto">
      <header className="flex-shrink-0">
        <div className="flex items-center justify-end gap-4 text-gray-500 dark:text-gray-400">
            <button onClick={toggleTheme} className="hover:text-black dark:hover:text-white">
              {theme === 'dark' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-1 cursor-pointer hover:text-black dark:hover:text-white">
              <GlobeIcon className="w-5 h-5" />
              <span className="text-sm">Tiếng Việt</span>
            </div>
        </div>
        <div className="text-center pb-4">
          <h1 className="text-2xl font-bold text-black dark:text-white">ART STUDIO - MTA PRODUCTION</h1>
          {/* Removed old contact info */}
        </div>
        
        <nav className="flex justify-center my-4 border-b border-gray-300 dark:border-gray-700">
          <NavButton tabName="studio">
            <WandIcon className="w-5 h-5" /> Studio
          </NavButton>
          <NavButton tabName="analyzer">
            <MagnifyingGlassIcon className="w-5 h-5" /> Phân tích
          </NavButton>
          <NavButton tabName="hair">
            <SparklesIcon className="w-5 h-5" /> Thay Tóc
          </NavButton>
          <NavButton tabName="extractor">
            <ScissorsIcon className="w-5 h-5" /> Tách Đồ
          </NavButton>
          <NavButton tabName="remover">
            <MagicWandIcon className="w-5 h-5" /> Xóa
          </NavButton>
           <NavButton tabName="enhancer">
            <RocketIcon className="w-5 h-5" /> Nâng Cấp
          </NavButton>
           <NavButton tabName="editor">
            <PencilSquareIcon className="w-5 h-5" /> Editor
          </NavButton>
        </nav>
      </header>
      
      {activeTab === 'studio' && (
        <>
            <div className="flex-1 p-1 h-full"> {/* Changed from flex-grow overflow-y-auto to flex-1 h-full */}
                <Section icon={<StarIcon className="w-6 h-6"/>} title="Tính năng">
                    <ul className="text-sm text-gray-600 list-disc list-inside dark:text-gray-400 space-y-1">
                        <li>Tạo kiểu dáng vật thể theo bất kỳ thể nào từ bản phác thảo.</li>
                        <li>Sử dụng nhiều Preset chuyên nghiệp.</li>
                        <li>Preset Controller v3 cho đầu ra ảnh 8K.</li>
                    </ul>
                </Section>

                <Section icon={<UserIcon className="w-6 h-6"/>} title="Nhân vật">
                  <div className="space-y-3">
                      {characterImages.map((file, index) => (
                          <div key={index} className="p-3 bg-gray-200/50 dark:bg-gray-900/30 rounded-lg">
                              <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-2">NV{index + 1}</label>
                              {file ? (
                                  <ImagePreview file={file} onRemove={() => removeImage(index, 'character')} />
                              ) : (
                                  <ImageUpload 
                                      text={`Tải ảnh tham chiếu NV${index + 1}`} 
                                      onFileSelect={(files) => handleFileSelect(files, 'character', index)} 
                                      multiple={false}
                                  />
                              )}
                          </div>
                      ))}
                      <button
                          onClick={addCharacterSlot}
                          className="w-full flex items-center justify-center gap-2 py-2 px-4 text-sm font-medium text-blue-600 bg-blue-100 rounded-lg hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:hover:bg-blue-900"
                      >
                          <PlusIcon className="w-4 h-4" />
                          Thêm nhân vật
                      </button>
                  </div>
                    <textarea
                        value={config.characterDescription}
                        onChange={e => updateConfig('characterDescription', e.target.value)}
                        placeholder="HOẶC mô tả nhân vật (VD: một phụ nữ châu Á, 30 tuổi...)"
                        rows={2}
                        className="w-full p-3 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500 mt-4"
                    />
                    <div className="flex items-center justify-between p-3 bg-gray-200 rounded-lg dark:bg-gray-900/50 mt-4">
                        <div className="flex items-center gap-2 font-semibold text-black dark:text-white">
                            <DnaIcon className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                            <span>Khóa DNA Nhân vật</span>
                        </div>
                        <Switch checked={config.lockDna} onChange={checked => updateConfig('lockDna', checked)} />
                    </div>
                </Section>

                <Section icon={<TshirtIcon className="w-6 h-6"/>} title="Bản phác thảo / Phong cách" subtitle="(Tùy chọn)">
                    <ImageUpload text="Tải ảnh phác thảo, phong cách" onFileSelect={(files) => handleFileSelect(files, 'sketch')} multiple={true} />
                    <div className="grid grid-cols-3 gap-2">
                        {sketchImages.map((file, index) => (
                            <ImagePreview key={index} file={file} onRemove={() => removeImage(index, 'sketch')} />
                        ))}
                    </div>
                    <textarea
                        value={config.sketchDescription}
                        onChange={e => updateConfig('sketchDescription', e.target.value)}
                        placeholder="HOẶC mô tả phong cách (VD: tranh sơn dầu, nghệ thuật anime...)"
                        rows={2}
                        className="w-full p-3 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                    />
                </Section>
                
                <Section icon={<CameraIcon className="w-6 h-6"/>} title="Bối cảnh">
                    {contextImage ? (
                        <ImagePreview file={contextImage} onRemove={() => removeImage(0, 'context')} />
                    ) : (
                        <ImageUpload text="Tải ảnh bối cảnh" onFileSelect={(files) => handleFileSelect(files, 'context')} />
                    )}
                    <textarea
                        value={config.contextDescription}
                        onChange={e => updateConfig('contextDescription', e.target.value)}
                        placeholder="HOẶC mô tả bối cảnh (VD: NV1 kết hợp NV2 đứng trước tường graffiti...)"
                        rows={3}
                        className="w-full p-3 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                    />
                </Section>

                <Section icon={<LightbulbIcon className="w-6 h-6"/>} title="Chỉ dẫn chung" subtitle="(Tùy chọn)">
                    <textarea
                        value={config.generalInstructions}
                        onChange={e => updateConfig('generalInstructions', e.target.value)}
                        placeholder="VD: mỉm cười, nhìn thẳng vào máy ảnh..."
                        rows={2}
                        className="w-full p-3 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                    />
                </Section>

                <ToggleButtonGroup
                    label="Tỷ lệ khung hình"
                    options={["Auto", "9:16", "16:9", "3:4", "4:3", "1:1"]}
                    selected={config.aspectRatio}
                    onSelect={v => updateConfig('aspectRatio', v as AspectRatio)}
                />
                
                <div className="mt-4">
                <ToggleButtonGroup
                    label="Định dạng đầu ra"
                    options={["PNG", "JPG", "WEBP"]}
                    selected={config.outputFormat}
                    onSelect={v => updateConfig('outputFormat', v as OutputFormat)}
                />
                </div>

                <div className="mt-4">
                    <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-300">Chất lượng</label>
                    <div className="flex flex-col gap-2">
                        {(["DCI 4K", "8K", "10K"] as Quality[]).map(q => (
                            <button
                                key={q}
                                onClick={() => updateConfig('quality', q)}
                                className={`w-full p-2.5 text-sm rounded-md transition-colors ${config.quality === q ? 'bg-blue-600 text-white font-semibold' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}
                            >{q}</button>
                        ))}
                    </div>
                </div>

                <div className="mt-6">
                    <label className="block mb-2 text-sm font-semibold text-gray-800 dark:text-gray-200">Prompt Tích cực</label>
                    <textarea
                        value={config.positivePrompt}
                        onChange={e => updateConfig('positivePrompt', e.target.value)}
                        rows={5}
                        className="w-full p-3 text-xs bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                <div className="mt-4">
                    <label className="block mb-2 text-sm font-semibold text-gray-800 dark:text-gray-200">Prompt Tiêu cực</label>
                    <textarea
                        value={config.negativePrompt}
                        onChange={e => updateConfig('negativePrompt', e.target.value)}
                        rows={5}
                        className="w-full p-3 text-xs bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                {/* Golden Border Toggle */}
                <Section icon={<StarIcon className="w-6 h-6 text-yellow-500 dark:text-yellow-400" />} title="Đường Bo Vàng Gold">
                    <div className="flex items-center justify-between p-3 bg-gray-200 rounded-lg dark:bg-gray-900/50">
                        <span className="font-medium text-sm text-black dark:text-white">Hiển thị đường bo vàng gold</span>
                        <Switch checked={showGoldenBorder} onChange={setShowGoldenBorder} />
                    </div>
                </Section>
            </div>
            <footer className="flex-shrink-0 pt-4 border-t border-gray-300 dark:border-gray-700">
                <div className="flex gap-4">
                    <button 
                        onClick={onGenerate}
                        disabled={isLoading}
                        className="flex items-center justify-center w-full gap-2 px-4 py-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                          <div className="flex items-center gap-2">
                            <WandIcon className="w-5 h-5 text-white animate-pulse" />
                            <span>Đang tạo...</span>
                          </div>
                        ) : (
                          <>
                            <WandIcon className="w-5 h-5"/>
                            <span>Tạo ảnh Studio</span>
                          </>
                        )}
                    </button>
                    <button onClick={onReset} className="flex items-center justify-center gap-2 px-4 py-3 font-bold bg-gray-200 rounded-lg text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-50 dark:hover:bg-gray-500">
                        <HistoryIcon className="w-5 h-5"/>
                        Làm lại
                    </button>
                </div>
                <div className="mt-4">
                    <PostProcessingPanel 
                        concepts={concepts}
                        onApplyPreset={onApplyPreset}
                        disabled={isPostProcessingDisabled}
                        activePresetName={activePresetName}
                    />
                </div>
                <div className="mt-4">
                  <CameraAnglePanel 
                      angles={angles}
                      onApplyAngle={onApplyAngle}
                      disabled={isPostProcessingDisabled}
                      activeAngleName={activeAngleName}
                  />
                </div>
            </footer>
        </>
      )}
      {activeTab === 'analyzer' && (
        <>
            <div className="flex-1 p-1 h-full"> {/* Changed from flex-grow overflow-y-auto to flex-1 h-full */}
                <Section icon={<MagnifyingGlassIcon className="w-6 h-6"/>} title="Phân tích hình ảnh">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Tải lên một hình ảnh để nhận được một phân tích chi tiết từ AI.
                    </p>
                    {analysisImage ? (
                        <ImagePreview file={analysisImage} onRemove={removeAnalysisImage} />
                    ) : (
                        <ImageUpload text="Tải lên hình ảnh để phân tích" onFileSelect={handleAnalysisFileSelect} />
                    )}
                </Section>
            </div>
            <footer className="flex-shrink-0 pt-4 border-t border-gray-300 dark:border-gray-700">
                <div className="flex gap-4">
                    <button
                        onClick={onAnalyze}
                        disabled={isAnalyzing || !analysisImage}
                        className="flex items-center justify-center w-full gap-2 px-4 py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed"
                    >
                        {isAnalyzing ? (
                          <div className="flex items-center gap-2">
                            <MagnifyingGlassIcon className="w-5 h-5 text-white animate-pulse" />
                            <span>Đang phân tích...</span>
                          </div>
                        ) : (
                          <>
                            <MagnifyingGlassIcon className="w-5 h-5"/>
                            <span>Phân tích ảnh</span>
                          </>
                        )}
                    </button>
                    <button onClick={onAnalysisReset} className="flex items-center justify-center gap-2 px-4 py-3 font-bold bg-gray-200 rounded-lg text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-50 dark:hover:bg-gray-500">
                        <HistoryIcon className="w-5 h-5"/>
                        Làm lại
                    </button>
                </div>
                {/* New: Generate Prompt button */}
                <div className="mt-4">
                    <button
                        onClick={onGeneratePrompt}
                        // FIX: Use the analysisResult prop to correctly disable the button.
                        disabled={!generatedJsonPrompt && (!analysisImage || !analysisResult || isAnalyzing || isGeneratingPrompt)}
                        className="flex items-center justify-center w-full gap-2 px-4 py-3 font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed"
                    >
                        {isGeneratingPrompt ? (
                            <div className="flex items-center gap-2">
                                <LightbulbIcon className="w-5 h-5 text-white animate-pulse" />
                                <span>Đang tạo prompt...</span>
                            </div>
                        ) : (
                            <>
                                <LightbulbIcon className="w-5 h-5"/>
                                <span>Tạo Prompt (JSON)</span>
                            </>
                        )}
                    </button>
                </div>
                 {/* New: Generated JSON Prompt display */}
                {generatedJsonPrompt && (
                    <div className="mt-4">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200">AI Prompt (JSON)</label>
                            <button
                                onClick={handleCopyJsonPrompt}
                                className={`flex items-center gap-2 px-3 py-1 text-sm font-semibold text-white rounded-md shadow-sm transition-colors ${isCopiedJsonPrompt ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                                disabled={isCopiedJsonPrompt}
                            >
                                {isCopiedJsonPrompt ? <CheckIcon className="w-4 h-4" /> : <ClipboardIcon className="w-4 h-4" />}
                                {isCopiedJsonPrompt ? 'Đã sao chép!' : 'Sao chép'}
                            </button>
                        </div>
                        <textarea
                            readOnly
                            value={generatedJsonPrompt}
                            rows={8}
                            className="w-full p-3 text-xs bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500 resize-none font-mono"
                            style={{ whiteSpace: 'pre-wrap' }}
                        />
                    </div>
                )}
            </footer>
        </>
      )}
      {activeTab === 'hair' && (
        <>
            <div className="flex-1 p-1 h-full"> {/* Changed from flex-grow overflow-y-auto to flex-1 h-full */}
                <Section icon={<SparklesIcon className="w-6 h-6" />} title="Thay Tóc - Beauty/Idol/Model">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Thay đổi kiểu tóc cho nhân vật, giữ nguyên danh tính và bối cảnh gốc.
                    </p>
                </Section>

                <Section icon={<UserIcon className="w-6 h-6"/>} title="1. Ảnh tham chiếu (bắt buộc)">
                    {hairStyleImage ? (
                        <ImagePreview file={hairStyleImage} onRemove={removeHairStyleImage} />
                    ) : (
                        <ImageUpload text="Tải lên ảnh nhân vật" onFileSelect={handleHairStyleFileSelect} />
                    )}
                </Section>

                <Section icon={<StarIcon className="w-6 h-6"/>} title="2. Kiểu tóc">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        Tải ảnh kiểu tóc HOẶC chọn preset bên dưới.
                    </p>
                    {hairRefImage ? (
                        <ImagePreview file={hairRefImage} onRemove={removeHairRefImage} />
                    ) : (
                        <ImageUpload text="Tải ảnh mẫu màu tóc (tùy chọn)" onFileSelect={handleHairRefFileSelect} />
                    )}
                    <select
                        value={hairPreset}
                        onChange={(e) => setHairPreset(e.target.value)}
                        className="w-full p-2.5 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500 mt-2"
                    >
                        <option value="">Chọn preset kiểu tóc...</option>
                        {/* Example presets for demonstration */}
                        <option value="Long Wavy">Long Wavy</option>
                        <option value="Short Bob">Short Bob</option>
                        <option value="Messy Bun">Messy Bun</option>
                        <option value="Slick Back">Slick Back</option>
                        <option value="Pixie Cut">Pixie Cut</option>
                    </select>
                </Section>

                <Section icon={<MagicWandIcon className="w-6 h-6"/>} title="3. Tùy chỉnh">
                    <input
                        type="text"
                        value={hairColor}
                        onChange={(e) => setHairColor(e.target.value)}
                        placeholder="Màu tóc, VD: chocolate brown lạnh"
                        className="w-full p-3 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <textarea
                        value={hairGeneralPrompt}
                        onChange={(e) => setHairGeneralPrompt(e.target.value)}
                        placeholder="Chỉ dẫn chung, VD: phong cách idol Hàn, soft glam..."
                        rows={2}
                        className="w-full p-3 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500 mt-2"
                    />

                    <div className="space-y-3 mt-4">
                        <div className="flex items-center justify-between p-3 bg-gray-200 rounded-lg dark:bg-gray-900/50">
                            <span className="font-medium text-sm text-black dark:text-white">Giữ nền gốc</span>
                            <Switch checked={hairToggles.keepBackground} onChange={checked => setHairToggles(prev => ({ ...prev, keepBackground: checked }))} />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-200 rounded-lg dark:bg-gray-900/50">
                            <span className="font-medium text-sm text-black dark:text-white">Làm sạch tóc con</span>
                            <Switch checked={hairToggles.cleanFlyaway} onChange={checked => setHairToggles(prev => ({ ...prev, cleanFlyaway: checked }))} />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-200 rounded-lg dark:bg-gray-900/50">
                            <span className="font-medium text-sm text-black dark:text-white">Tăng bóng tóc</span>
                            <Switch checked={hairToggles.boostHairGloss} onChange={checked => setHairToggles(prev => ({ ...prev, boostHairGloss: checked }))} />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-200 rounded-lg dark:bg-gray-900/50">
                            <span className="font-medium text-sm text-black dark:text-white">Khớp cân bằng trắng</span>
                            <Switch checked={hairToggles.whiteBalanceMatch} onChange={checked => setHairToggles(prev => ({ ...prev, whiteBalanceMatch: checked }))} />
                        </div>
                         <div className="flex items-center justify-between p-3 bg-gray-200 rounded-lg dark:bg-gray-900/50">
                            <span className="font-medium text-sm text-black dark:text-white">Blend mép tóc mềm</span>
                            <Switch checked={hairToggles.softEdgeBlend} onChange={checked => setHairToggles(prev => ({ ...prev, softEdgeBlend: checked }))} />
                        </div>
                    </div>

                    <div className="mt-4">
                        <label htmlFor="hair-intensity-slider" className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
                            Mức độ thay đổi: {Math.round(hairIntensity * 100)}%
                        </label>
                        <input
                            id="hair-intensity-slider"
                            type="range"
                            min="0"
                            max="1"
                            step="0.05"
                            value={hairIntensity}
                            onChange={(e) => setHairIntensity(parseFloat(e.target.value))}
                            className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                        />
                    </div>
                </Section>
            </div>
            <footer className="flex-shrink-0 pt-4 border-t border-gray-300 dark:border-gray-700">
                <div className="flex gap-4">
                    <button
                        onClick={onHairStyle}
                        disabled={isChangingHair || !hairStyleImage || (!hairRefImage && !hairPreset)}
                        className="flex items-center justify-center w-full gap-2 px-4 py-3 font-bold text-white bg-pink-600 rounded-lg hover:bg-pink-700 disabled:bg-pink-800 disabled:cursor-not-allowed"
                    >
                        {isChangingHair ? (
                            <div className="flex items-center gap-2">
                                <SparklesIcon className="w-5 h-5 text-white animate-pulse" />
                                <span>Đang thay tóc...</span>
                            </div>
                        ) : (
                            <>
                                <SparklesIcon className="w-5 h-5"/>
                                <span>Áp Dụng Kiểu Tóc</span>
                            </>
                        )}
                    </button>
                    <button onClick={onHairStyleReset} className="flex items-center justify-center gap-2 px-4 py-3 font-bold bg-gray-200 rounded-lg text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-50 dark:hover:bg-gray-500">
                        <HistoryIcon className="w-5 h-5"/>
                        Làm lại
                    </button>
                </div>
            </footer>
        </>
      )}
      {activeTab === 'extractor' && (
        <>
            <div className="flex-1 p-1 h-full"> {/* Changed from flex-grow overflow-y-auto to flex-1 h-full */}
                <Section icon={<ScissorsIcon className="w-6 h-6"/>} title="Tách Vật Phẩm">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Tải lên một hình ảnh để AI tự động tách vật phẩm, xóa người và nền, sau đó hoàn thiện sản phẩm.
                    </p>
                </Section>
                <Section icon={<UploadIcon className="w-6 h-6"/>} title="1. Tải lên Ảnh Gốc">
                    {extractorImage ? (
                        <ImagePreview file={extractorImage} onRemove={removeExtractorImage} />
                    ) : (
                        <ImageUpload text="Tải lên hình ảnh sản phẩm" onFileSelect={handleExtractorFileSelect} />
                    )}
                </Section>
                <Section icon={<PencilIcon className="w-6 h-6"/>} title="2. Mô tả Vật phẩm (Khuyên dùng)">
                    <textarea
                        value={extractorDescription}
                        onChange={e => setExtractorDescription(e.target.value)}
                        placeholder="Ví dụ: chiếc váy hoa màu xanh ở trung tâm ảnh"
                        rows={2}
                        className="w-full p-3 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                    />
                </Section>
                 <Section icon={<FaceSmileIcon className="w-6 h-6"/>} title="3. Chọn Kiểu Hiển thị">
                    <ExtractorStyleChips selected={extractorStyle} onSelect={setExtractorStyle} />
                </Section>
            </div>
            <footer className="flex-shrink-0 pt-4 border-t border-gray-300 dark:border-gray-700">
                <div className="flex gap-4">
                    <button
                        onClick={onExtract}
                        disabled={isExtracting || !extractorImage}
                        className="flex items-center justify-center w-full gap-2 px-4 py-3 font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed"
                    >
                        {isExtracting ? (
                          <div className="flex items-center gap-2">
                            <ScissorsIcon className="w-5 h-5 text-white animate-pulse" />
                            <span>Đang tách & hoàn thiện...</span>
                          </div>
                        ) : (
                          <>
                            <ScissorsIcon className="w-5 h-5"/>
                            <span>Tách & Hoàn Thiện</span>
                          </>
                        )}
                    </button>
                    <button onClick={onExtractorReset} className="flex items-center justify-center gap-2 px-4 py-3 font-bold bg-gray-200 rounded-lg text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-50 dark:hover:bg-gray-500">
                        <HistoryIcon className="w-5 h-5"/>
                        Làm lại
                    </button>
                </div>
            </footer>
        </>
      )}
      {activeTab === 'remover' && (
        <>
            <div className="flex-1 p-1 h-full"> {/* Changed from flex-grow overflow-y-auto to flex-1 h-full */}
                <Section icon={<MagicWandIcon className="w-6 h-6"/>} title="Xóa Đối Tượng & Watermark">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Xóa các đối tượng, văn bản hoặc logo không mong muốn khỏi hình ảnh của bạn.
                    </p>
                </Section>
                <Section icon={<UploadIcon className="w-6 h-6"/>} title="1. Tải lên Ảnh Gốc">
                    {removerImage ? (
                        <ImagePreview file={removerImage} onRemove={removeRemoverImage} />
                    ) : (
                        <ImageUpload text="Tải lên hình ảnh để chỉnh sửa" onFileSelect={handleRemoverFileSelect} />
                    )}
                </Section>
                <Section icon={<StarIcon className="w-6 h-6"/>} title="2. Chọn chế độ">
                    <div className="flex gap-2">
                        <button
                            onClick={() => setRemoverEditMode('object')}
                            className={`flex-1 px-4 py-2 text-sm rounded-lg font-medium transition-colors ${removerEditMode === 'object' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}
                        >
                            Xóa Đối Tượng
                        </button>
                        <button
                            onClick={() => setRemoverEditMode('watermark')}
                            className={`flex-1 px-4 py-2 text-sm rounded-lg font-medium transition-colors ${removerEditMode === 'watermark' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}
                        >
                            Xóa Watermark/Text
                        </button>
                    </div>
                </Section>
                {removerEditMode === 'object' && (
                    <Section icon={<PencilIcon className="w-6 h-6"/>} title="3. Chọn đối tượng">
                        <div className="flex gap-2">
                            <button
                                onClick={() => setRemoverObjectRemovalMode('mask')}
                                className={`flex-1 px-4 py-2 text-sm rounded-lg font-medium transition-colors ${removerObjectRemovalMode === 'mask' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}
                            >
                                Vẽ để chọn
                            </button>
                            <button
                                onClick={() => setRemoverObjectRemovalMode('prompt')}
                                className={`flex-1 px-4 py-2 text-sm rounded-lg font-medium transition-colors ${removerObjectRemovalMode === 'prompt' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}
                            >
                                Dùng văn bản
                            </button>
                        </div>
                        {removerObjectRemovalMode === 'mask' ? (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                                Dùng cọ vẽ trên màn hình chính để chọn vùng cần xóa.
                            </p>
                        ) : (
                            <textarea
                                value={removerObjectPrompt}
                                onChange={e => setRemoverObjectPrompt(e.target.value)}
                                placeholder="Mô tả đối tượng cần xóa (VD: người phụ nữ đang đứng, logo ở góc trên bên phải...)"
                                rows={2}
                                className="w-full p-3 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500 mt-2"
                            />
                        )}
                    </Section>
                )}
            </div>
            <footer className="flex-shrink-0 pt-4 border-t border-gray-300 dark:border-gray-700">
                <div className="flex gap-4">
                    <button
                        onClick={onProcessRemover}
                        disabled={isRemoving || !removerImage || (removerEditMode === 'object' && removerObjectRemovalMode === 'prompt' && !removerObjectPrompt.trim())}
                        className="flex items-center justify-center w-full gap-2 px-4 py-3 font-bold text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:bg-red-800 disabled:cursor-not-allowed"
                    >
                        {isRemoving ? (
                          <div className="flex items-center gap-2">
                            <MagicWandIcon className="w-5 h-5 text-white animate-pulse" />
                            <span>Đang xóa...</span>
                          </div>
                        ) : (
                          <>
                            <MagicWandIcon className="w-5 h-5"/>
                            <span>Xóa ngay</span>
                          </>
                        )}
                    </button>
                    <button onClick={onRemoverReset} className="flex items-center justify-center gap-2 px-4 py-3 font-bold bg-gray-200 rounded-lg text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-50 dark:hover:bg-gray-500">
                        <HistoryIcon className="w-5 h-5"/>
                        Làm lại
                    </button>
                </div>
            </footer>
        </>
      )}
      {activeTab === 'enhancer' && (
        <>
            <div className="flex-1 p-1 h-full"> {/* Changed from flex-grow overflow-y-auto to flex-1 h-full */}
                 <Section icon={<RocketIcon className="w-6 h-6"/>} title="Nâng Cấp Ảnh Pro">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Sử dụng Imagen 4.0 để nâng cấp ảnh của bạn lên chất lượng siêu thực, khôi phục chi tiết và chỉnh sửa phong cách.
                    </p>
                </Section>
                <Section icon={<UploadIcon className="w-6 h-6"/>} title="1. Tải lên Ảnh Gốc">
                    {enhancerImage ? (
                        <ImagePreview file={enhancerImage} onRemove={onEnhancerReset} />
                    ) : (
                        <ImageUpload text="Tải lên hình ảnh để nâng cấp" onFileSelect={handleEnhancerFileSelect} />
                    )}
                </Section>

                <Section icon={<StarIcon className="w-6 h-6"/>} title="2. Tùy chỉnh chức năng nâng cấp">
                    <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-300">Mục tiêu xử lý</label>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                        <button onClick={() => setEnhancerTask('enhance')} className={`px-3 py-2 text-sm rounded-md transition-colors ${enhancerTask === 'enhance' ? 'bg-blue-600 text-white font-semibold' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}>
                            <FaceSmileIcon className="w-4 h-4 inline-block mr-2" />Tăng độ nét
                        </button>
                        <button onClick={() => setEnhancerTask('color')} className={`px-3 py-2 text-sm rounded-md transition-colors ${enhancerTask === 'color' ? 'bg-blue-600 text-white font-semibold' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}>
                             <LightbulbIcon className="w-4 h-4 inline-block mr-2" />Cân chỉnh
                        </button>
                        <button onClick={() => setEnhancerTask('studio')} className={`px-3 py-2 text-sm rounded-md transition-colors ${enhancerTask === 'studio' ? 'bg-blue-600 text-white font-semibold' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}>
                            <WandIcon className="w-4 h-4 inline-block mr-2" />Chuẩn Studio
                        </button>
                        <button onClick={() => setEnhancerTask('natural')} className={`px-3 py-2 text-sm rounded-md transition-colors ${enhancerTask === 'natural' ? 'bg-blue-600 text-white font-semibold' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}>
                            <SunIcon className="w-4 h-4 inline-block mr-2" />Tự nhiên
                        </button>
                        <button onClick={() => setEnhancerTask('skin')} className={`col-span-2 px-3 py-2 text-sm rounded-md transition-colors ${enhancerTask === 'skin' ? 'bg-blue-600 text-white font-semibold' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}>
                            <UserIcon className="w-4 h-4 inline-block mr-2" />Khôi phục da
                        </button>
                    </div>

                    <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-300">Mức độ nâng cấp</label>
                    <div className="grid grid-cols-4 gap-2 mb-4">
                        {(['2K', '4K', '8K', '10K'] as ('2K' | '4K' | '8K' | '10K')[ ]).map(q => (
                            <button
                                key={q}
                                onClick={() => setEnhancerQuality(q)}
                                className={`px-3 py-2 text-sm rounded-md transition-colors ${enhancerQuality === q ? 'bg-blue-600 text-white font-semibold' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}
                            >
                                {q}
                            </button>
                        ))}
                    </div>

                    <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-300">Phong cách ảnh</label>
                    <div className="grid grid-cols-2 gap-2">
                        {(['natural', 'studio', 'cinematic', 'soft', 'landscape'] as ('natural' | 'studio' | 'cinematic' | 'soft' | 'landscape')[]).map(s => (
                            <button
                                key={s}
                                onClick={() => setEnhancerStyle(s)}
                                className={`px-3 py-2 text-sm rounded-md transition-colors ${enhancerStyle === s ? 'bg-blue-600 text-white font-semibold' : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'}`}
                            >
                                {s.charAt(0).toUpperCase() + s.slice(1)}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={onGenerateEnhancerPrompt}
                        className="flex items-center justify-center w-full gap-2 px-4 py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed mt-4"
                    >
                        <LightbulbIcon className="w-5 h-5"/>
                        Sinh Lệnh Xử Lý
                    </button>
                </Section>

                <Section icon={<PencilIcon className="w-6 h-6"/>} title="3. Lệnh xử lý">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        Lệnh sẽ xuất hiện tại đây sau khi bạn bấm 'Sinh Lệnh Xử Lý'.
                    </p>
                    <textarea
                        readOnly
                        value={enhancerPrompt}
                        rows={8}
                        className="w-full p-3 text-xs bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 resize-none font-mono"
                    />
                </Section>
            </div>
            <footer className="flex-shrink-0 pt-4 border-t border-gray-300 dark:border-gray-700">
                <div className="flex gap-4">
                    <button
                        onClick={onEnhance}
                        disabled={isEnhancing || !enhancerImage || !enhancerPrompt}
                        className="flex items-center justify-center w-full gap-2 px-4 py-3 font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 disabled:bg-emerald-800 disabled:cursor-not-allowed"
                    >
                        {isEnhancing ? (
                          <div className="flex items-center gap-2">
                            <RocketIcon className="w-5 h-5 text-white animate-pulse" />
                            <span>Đang nâng cấp...</span>
                          </div>
                        ) : (
                          <>
                            <RocketIcon className="w-5 h-5"/>
                            <span>Tăng Chất Lượng</span>
                          </>
                        )}
                    </button>
                    <button onClick={onEnhancerReset} className="flex items-center justify-center gap-2 px-4 py-3 font-bold bg-gray-200 rounded-lg text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-50 dark:hover:bg-gray-500">
                        <HistoryIcon className="w-5 h-5"/>
                        Làm lại
                    </button>
                </div>
            </footer>
        </>
      )}
      {activeTab === 'editor' && (
        <>
            <div className="flex-1 p-1 h-full"> {/* Changed from flex-grow overflow-y-auto to flex-1 h-full */}
                <Section icon={<PencilSquareIcon className="w-6 h-6"/>} title="AI Image Editor">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Dùng văn bản để chỉnh sửa ảnh. Thêm bộ lọc, xóa đối tượng
                        hoặc thay đổi phong cách.
                    </p>
                </Section>
                <Section icon={<UploadIcon className="w-6 h-6"/>} title="1. Tải ảnh lên">
                    {editorImage ? (
                        <ImagePreview file={editorImage} onRemove={removeEditorImage} />
                    ) : (
                        <ImageUpload text="Tải ảnh lên để chỉnh sửa" onFileSelect={handleEditorFileSelect} />
                    )}
                </Section>
                <Section icon={<PencilIcon className="w-6 h-6"/>} title="2. Chỉ dẫn Chỉnh sửa">
                    <textarea
                        value={editorPrompt}
                        onChange={e => setEditorPrompt(e.target.value)}
                        placeholder="VD: 'Thêm bộ lọc phim retro', 'Làm cho bầu trời trông như hoàng hôn', 'Xóa người ở hậu cảnh'"
                        rows={3}
                        className="w-full p-3 text-sm bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                        HOẶC tải lên ảnh trang phục, phụ kiện để mặc thử.
                    </p>
                    <ImageUpload text="Tải ảnh trang phục / phụ kiện" onFileSelect={handleEditorAccessoryFileSelect} multiple={true} />
                    <div className="grid grid-cols-3 gap-2">
                        {editorAccessoryImages.map((file, index) => (
                            <ImagePreview key={index} file={file} onRemove={() => removeEditorAccessoryImage(index)} />
                        ))}
                    </div>
                </Section>
                 <AspectRatioSelector
                    label="Tỷ lệ khung hình đầu ra"
                    options={["Auto", "1:1", "3:4", "4:3", "9:16", "16:9"]}
                    selected={editorAspectRatio}
                    onSelect={setEditorAspectRatio}
                />
            </div>
            <footer className="flex-shrink-0 pt-4 border-t border-gray-300 dark:border-gray-700">
                <div className="flex gap-4">
                    <button
                        onClick={onEditImage}
                        disabled={isEditing || !editorImage || (!editorPrompt.trim() && editorAccessoryImages.length === 0)}
                        className="flex items-center justify-center w-full gap-2 px-4 py-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed"
                    >
                        {isEditing ? (
                          <div className="flex items-center gap-2">
                            <PencilSquareIcon className="w-5 h-5 text-white animate-pulse" />
                            <span>Đang áp dụng chỉnh sửa...</span>
                          </div>
                        ) : (
                          <>
                            <PencilSquareIcon className="w-5 h-5"/>
                            <span>Áp Dụng Chỉnh sửa</span>
                          </>
                        )}
                    </button>
                    <button onClick={onEditorReset} className="flex items-center justify-center gap-2 px-4 py-3 font-bold bg-gray-200 rounded-lg text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-50 dark:hover:bg-gray-500">
                        <HistoryIcon className="w-5 h-5"/>
                        Làm lại
                    </button>
                </div>
            </footer>
        </>
      )}
    </aside>
  );
}