import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { generateImage, applyPostProcessing, cropPortrait, analyzeImage, extractItem, describeImageContext, processInpainting, enhanceImage, editImageWithPrompt, applyCameraAngle, changeHairStyle } from './services/geminiService';
import { addGoldenBorderToImage } from './services/imageUtils'; // Import the new utility
import type { StudioConfig, UploadedFile, Preset, EditorAspectRatio, CameraAngle, HairStyleToggles, AspectRatio, Quality, OutputFormat } from './types';
// FIX: Import SparklesIcon and MagicWandIcon
import { WandIcon, DownloadIcon, UserIcon, MagnifyingGlassIcon, ClipboardIcon, CheckIcon, ScissorsIcon, ExclamationIcon, UploadIcon, PencilIcon, HandIcon, MinusIcon, PlusIcon, ZoomOutIcon, ZoomInIcon, ResetZoomIcon, RocketIcon, PencilSquareIcon, LightbulbIcon, FaceSmileIcon, SparklesIcon, MagicWandIcon, HistoryIcon, SunIcon } from './components/icons'; // Added missing icons
import { MASTER_MECHANISM_CONCEPT } from './concepts/masterMechanism';
import { IMAGE_PROCESSING_CONCEPT } from './concepts/imageProcessing';
import { EDITORIAL_CONCEPT } from './concepts/editorial';
import { CAMERA_ANGLES } from './concepts/cameraAngles';
import { CAMERA_LENS_PRESETS } from './concepts/camerasAndLenses';
import { AUTOMOTIVE_CONCEPT } from './concepts/automotive';
import { KHUNG_HINH_TREND_CONCEPT } from './concepts/khungHinhTrend';
import { SKIN_TONE_VARIANTS_CONCEPT } from './concepts/skinToneVariants';
import { MAN_ART_CONCEPT, MAN_POSTER_CONCEPT } from './concepts/blackDivinity'; // Import the new Man Art and Man Poster concepts
import { BEAUTY_PORCELAIN_GLOW_CONCEPT } from './concepts/beautyPorcelainGlow'; // Import the new Beauty Porcelain Glow concept
import { WINTER_ROMANCE_CONCEPT } from './concepts/winterRomance';


type ActiveTab = 'studio' | 'analyzer' | 'extractor' | 'remover' | 'enhancer' | 'editor' | 'hair';

// Resolution map based on user's specification
const RESOLUTION_MAP: Record<AspectRatio, Record<Quality, { width: number, height: number }>> = {
  "1:1": {
    "2K": { width: 2048, height: 2048 }, // Added for completeness, although 2K is not in Quality type
    "DCI 4K": { width: 4096, height: 4096 },
    "4K": { width: 4096, height: 4096 },
    "8K": { width: 8192, height: 8192 },
    "10K": { width: 10240, height: 10240 } // Adjusted to 10K resolution, was 8K
  },
  "3:4": {
    "2K": { width: 1536, height: 2048 }, // Added for completeness
    "DCI 4K": { width: 3072, height: 4096 },
    "4K": { width: 3072, height: 4096 },
    "8K": { width: 6144, height: 8192 },
    "10K": { width: 7680, height: 10240 } // Adjusted to 10K resolution
  },
  "4:3": {
    "2K": { width: 2048, height: 1536 }, // Added for completeness
    "DCI 4K": { width: 4096, height: 3072 },
    "4K": { width: 4096, height: 3072 },
    "8K": { width: 8192, height: 6144 },
    "10K": { width: 10240, height: 7680 } // Adjusted to 10K resolution
  },
  "9:16": {
    "2K": { width: 1152, height: 2048 }, // Added for completeness
    "DCI 4K": { width: 2304, height: 4096 },
    "4K": { width: 2304, height: 4096 },
    "8K": { width: 4608, height: 8192 },
    "10K": { width: 5760, height: 10240 } // Adjusted to 10K resolution
  },
  "16:9": {
    "2K": { width: 2048, height: 1152 }, // Added for completeness
    "DCI 4K": { width: 4096, height: 2304 },
    "4K": { width: 4096, height: 2304 },
    "8K": { width: 8192, height: 4608 },
    "10K": { width: 10240, height: 5760 } // Adjusted to 10K resolution
  },
  "Auto": { // Default fallback for "Auto" aspect ratio
    "2K": { width: 2048, height: 2048 },
    "DCI 4K": { width: 4096, height: 4096 },
    "4K": { width: 4096, height: 4096 },
    "8K": { width: 8192, height: 8192 },
    "10K": { width: 10240, height: 10240 }
  }
};


const initialConfig: StudioConfig = {
    characterDescription: '',
    lockDna: true,
    sketchDescription: '',
    contextDescription: '',
    generalInstructions: 'Nhân vật từ ảnh tham chiếu sẽ mặc trang phục và phụ kiện từ ảnh phác thảo/phong cách. Giữ nguyên hoàn toàn khuôn mặt và nhận dạng của nhân vật.',
    aspectRatio: '9:16',
    outputFormat: 'PNG',
    quality: 'DCI 4K',
    positivePrompt: "Photorealistic studio portrait. Skin shows fine micro-texture and subtle subsurface scattering; eyes tack sharp with crisp lashes; hairline blends cleanly with individual strands and natural flyaways. Fabric shows authentic weave, seams and natural wrinkles; metals reflect with tiny imperfections. Lighting coherent with scene; natural shadow falloff on cheekbone, jawline and nose. Background has believable micro-details; avoid CGI-clean look. 85mm equivalent, f/2.0–f/2.8; subject tack sharp, cinematic color grade; confident posture, slight asymmetry. Upscale portraits or full-body photos to 8K with true-to-life detail like high-end camera RAW. Preserve skin texture, hair, fabric, and natural lighting — no oversharpening, no artificiality. Super-detailed 8K upscaled original images preserve real human skin texture with visible pores, micro-hairs, fine fabric fibers, and natural tones. Maintain realistic lighting, cinematic contrast, and photo-realistic clarity. Emphasize natural micro-details around eyes, lips, and hair without over-sharpening. Render as authentic, film-quality photographic realism. CRUCIAL DNA PRESERVATION: The model's identity, face, and body MUST be perfectly preserved from the original image. Do not change the person. The final image must be of the same person. Maintain all defining characteristics (facial structure, skin tone, hair color and style, unique features)",
    negativePrompt: "plastic skin, waxy, airbrushed, porcelain finish, watercolor skin, low-frequency blur, fake beauty filter, AI artifacts, extra fingers, distorted hands, missing knuckles, wrong anatomy, blurry eyes, halo hair edges, warped text or logos, flat lighting, uniform background blur, banding, blown highlights, over-shar halos, perfect symmetry, CGI-clean background, changing the person, different person, inconsistent identity, changing character DNA, different hairstyle, different eye color, morphed face, blurry, low quality, jpeg artifacts, ugly, duplicate, morbid, out of frame, extra fingers, mutated hands, poorly drawn hands, poorly drawn face, mutation, deformed, bad anatomy, bad proportions, extra limbs, cloned face, disfigured, gross proportions, malformed limbs, missing arms, missing legs, extra arms, extra legs, fused fingers, too many fingers, long neck",
    showGoldenBorder: false, // Initial state for the golden border
    outputWidth: 2304, // Default for 9:16 DCI 4K
    outputHeight: 4096, // Default for 9:16 DCI 4K
};

const ImagePanel: React.FC<{
    title: string;
    imageUrl: string | null;
    isLoading: boolean;
    loadingText: string;
    error?: string | null;
    placeholder: React.ReactNode;
    onDownload?: (url: string) => void; // Modified to accept url
    onCrop?: () => void;
    progressColor?: string;
    showGoldenBorder: boolean; // Added for golden border feature
    onBack?: () => void; // Added for back button
    showCropButton?: boolean; // New prop to control crop button visibility
}> = ({ title, imageUrl, isLoading, loadingText, error, placeholder, onDownload, onCrop, progressColor, showGoldenBorder, onBack, showCropButton = true }) => {
    return (
        <div className="w-full h-full flex flex-col">
            <h3 className="text-lg font-semibold text-center mb-2 text-gray-700 dark:text-gray-300">{title}</h3>
            <div className={`flex-1 flex items-center justify-center bg-white dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-700 relative overflow-hidden transition-all duration-300
                ${showGoldenBorder && imageUrl ?
                    'ring-4 ring-yellow-400 ring-opacity-70 ring-offset-2 ring-offset-gray-800 shadow-lg shadow-yellow-500/50' : ''
                }`}
            >
                {isLoading && (
                    <div className="flex flex-col items-center gap-4 text-gray-600 dark:text-gray-400">
                        {title === "Ảnh gốc" && <WandIcon className="w-12 h-12 text-blue-500 animate-pulse" />}
                        {title === "Ảnh hậu kì" && (
                          (loadingText.includes("crop") || loadingText.includes("góc chụp")) ?
                            <UserIcon className="w-12 h-12 text-green-500 animate-pulse" /> :
                            <SparklesIcon className="w-12 h-12 text-purple-500 animate-pulse" />
                        )}
                        {title === "Chân Dung Đã Crop" && <UserIcon className="w-12 h-12 text-green-500 animate-pulse" />}
                        <span className="text-xl font-semibold">{loadingText}</span>
                        <div className="w-24 h-1.5 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                          <div className={`h-full ${progressColor || 'bg-blue-500'} animate-progress-indeterminate rounded-full`}></div>
                        </div>
                    </div>
                )}
                {error && !isLoading && (
                    <div className="text-center text-red-500 dark:text-red-400 p-4">
                        <h3 className="text-xl font-bold mb-2">An Error Occurred</h3>
                        <p className="text-sm bg-red-100 dark:bg-red-900/50 p-3 rounded-md">{error}</p>
                    </div>
                )}
                {!isLoading && !error && imageUrl && (
                    <>
                        <img src={imageUrl} alt={title} className="object-contain w-full h-full" />
                        <div className="absolute bottom-4 right-4 flex items-center gap-2">
                            {onBack && (
                                <button
                                    onClick={onBack}
                                    className="flex items-center gap-2 px-4 py-2 font-semibold text-white bg-gray-500 rounded-lg shadow-lg hover:bg-gray-600 transition-colors"
                                    aria-label="Back to Post-processed Image"
                                >
                                   <HistoryIcon className="w-5 h-5" />
                                   Quay lại Ảnh Hậu Kì
                                </button>
                            )}
                            {onCrop && showCropButton && (
                                <button
                                    onClick={onCrop}
                                    className="flex items-center gap-2 px-4 py-2 font-semibold text-white bg-green-600 rounded-lg shadow-lg hover:bg-green-700 transition-colors"
                                    aria-label="Crop portrait"
                                >
                                   <UserIcon className="w-5 h-5" />
                                   Crop Chân Dung
                                </button>
                            )}
                            {onDownload && (
                                 <button
                                    onClick={() => onDownload(imageUrl)} // Pass the current imageUrl
                                    className="flex items-center gap-2 px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
                                    aria-label="Download image"
                                >
                                   <DownloadIcon className="w-5 h-5" />
                                   Tải xuống
                                 </button>
                            )}
                        </div>
                    </>
                )}
                {!isLoading && !error && !imageUrl && placeholder}
            </div>
        </div>
    );
};

const MainDisplay: React.FC<{
    imageUrl: string | null;
    isLoading: boolean;
    error: string | null;
    postProcessedImageUrl: string | null;
    isPostProcessing: boolean;
    postProcessingError: string | null;
    isCropping: boolean;
    croppedPortraitUrl: string | null; // New prop
    isCroppedPortraitActive: boolean; // New prop
    croppedPortraitError: string | null; // New prop
    onCropPortrait: () => void;
    isApplyingAngle: boolean;
    showGoldenBorder: boolean;
    onBackToPostProcessed: () => void; // New prop
}> = ({ imageUrl, isLoading, error, postProcessedImageUrl, isPostProcessing, postProcessingError, isCropping, croppedPortraitUrl, isCroppedPortraitActive, croppedPortraitError, onCropPortrait, isApplyingAngle, showGoldenBorder, onBackToPostProcessed }) => {

    const handleDownload = async (url: string | null, type: 'original' | 'post-processed' | 'cropped-portrait') => {
        if (!url) return;

        let finalUrl = url;
        if (showGoldenBorder && type !== 'original') { // Apply golden border only to processed/cropped images
            try {
                finalUrl = await addGoldenBorderToImage(url, {
                    borderRadius: 12,
                    borderWidth: 4,
                    glowBlur: 15,
                    glowColor: 'rgba(255, 215, 0, 0.5)',
                    borderColor: '#FFD700',
                    padding: 8 // Add some padding so the glow is fully visible
                });
            } catch (e) {
                console.error("Failed to add golden border to image:", e);
                // Optionally, inform the user or fall back to downloading without border
                alert("Không thể thêm đường bo vàng gold. Ảnh sẽ được tải xuống không có đường bo.");
            }
        }

        const link = document.createElement('a');
        link.href = finalUrl;
        link.download = `ai-studio-image-${type}-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const getLoadingText = () => {
      if (isCropping) return "Đang crop chân dung...";
      if (isApplyingAngle) return "Đang áp dụng góc chụp...";
      if (isPostProcessing) return "Đang áp dụng concept...";
      return "AI đang tạo ra phép màu...";
    }

    // Determine which image and error to display in the second panel
    const secondaryImageUrl = isCroppedPortraitActive ? croppedPortraitUrl : postProcessedImageUrl;
    const secondaryImageError = isCroppedPortraitActive ? croppedPortraitError : postProcessingError;
    const secondaryImageTitle = isCroppedPortraitActive ? "Chân Dung Đã Crop" : "Ảnh hậu kì";
    const secondaryImageIsLoading = isCroppedPortraitActive ? isCropping : (isPostProcessing || isCropping || isApplyingAngle);

    return (
        <main className="flex-1 flex flex-col p-6 bg-gray-200 dark:bg-gray-800 overflow-y-auto"> {/* Changed from h-full min-h-0 to overflow-y-auto */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
                <ImagePanel
                    title="Ảnh gốc"
                    imageUrl={imageUrl}
                    isLoading={isLoading}
                    loadingText={getLoadingText()}
                    error={error}
                    placeholder={
                        <div className="text-center text-gray-500">
                            <h2 className="text-2xl font-bold mb-2">AI Image Studio</h2>
                            <p>Ảnh được tạo của bạn sẽ xuất hiện ở đây.</p>
                        </div>
                    }
                    onDownload={(url) => handleDownload(url, 'original')}
                    progressColor="bg-blue-500"
                    showGoldenBorder={showGoldenBorder} // Passed showGoldenBorder
                    showCropButton={false} // Crop button is only for the post-processed/cropped image
                />
                <ImagePanel
                    title={secondaryImageTitle}
                    imageUrl={secondaryImageUrl}
                    isLoading={secondaryImageIsLoading}
                    loadingText={getLoadingText()}
                    error={secondaryImageError}
                    placeholder={
                        <div className="text-center text-gray-500">
                             <h2 className="text-2xl font-bold mb-2">{secondaryImageTitle}</h2>
                            <p>Áp dụng một concept cho ảnh gốc.</p>
                        </div>
                    }
                    onDownload={(url) => handleDownload(url, isCroppedPortraitActive ? 'cropped-portrait' : 'post-processed')}
                    onCrop={(postProcessedImageUrl || imageUrl) && !isCroppedPortraitActive ? onCropPortrait : undefined} // Only allow cropping from postProcessedImageUrl or initial if no postProcess yet
                    progressColor={isCropping || isApplyingAngle ? "bg-green-500" : "bg-purple-500"}
                    showGoldenBorder={showGoldenBorder} // Passed showGoldenBorder
                    onBack={isCroppedPortraitActive ? onBackToPostProcessed : undefined}
                    showCropButton={!isCroppedPortraitActive && (postProcessedImageUrl || imageUrl) ? true : false} // Show crop button only if not already cropped and there's an image
                />
            </div>
        </main>
    );
};

const AnalysisDisplay: React.FC<{
    analysisImage: UploadedFile | null;
    analysisResult: string | null;
    isAnalyzing: boolean;
    analysisError: string | null;
    onGeneratePrompt: () => void; // New prop for generating prompt
    generatedJsonPrompt: string | null; // New prop for generated JSON prompt
    isGeneratingPrompt: boolean; // New prop for loading state
}> = ({ analysisImage, analysisResult, isAnalyzing, analysisError, onGeneratePrompt, generatedJsonPrompt, isGeneratingPrompt }) => {
    const [isCopiedAnalysis, setIsCopiedAnalysis] = useState(false);
    const [isCopiedJson, setIsCopiedJson] = useState(false);

    const handleCopyAnalysis = () => {
        if (!analysisResult) return;
        navigator.clipboard.writeText(analysisResult).then(() => {
            setIsCopiedAnalysis(true);
            setTimeout(() => setIsCopiedAnalysis(false), 2000);
        });
    };

    const handleCopyJson = () => {
        if (!generatedJsonPrompt) return;
        navigator.clipboard.writeText(generatedJsonPrompt).then(() => {
            setIsCopiedJson(true);
            setTimeout(() => setIsCopiedJson(false), 2000);
        });
    };

    useEffect(() => {
        setIsCopiedAnalysis(false);
    }, [analysisResult]);

    useEffect(() => {
        setIsCopiedJson(false);
    }, [generatedJsonPrompt]);

    return (
        <main className="flex-1 flex flex-col lg:flex-row p-6 bg-gray-200 dark:bg-gray-800 overflow-y-auto"> {/* Changed from h-full min-h-0 to overflow-y-auto */}
            <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-700 h-full min-h-[300px]">
                {analysisImage ? (
                    <img src={analysisImage.dataUrl} alt="Analysis subject" className="object-contain w-full h-full max-h-[85vh] p-2" />
                ) : (
                    <div className="text-center text-gray-500">
                        <h2 className="text-2xl font-bold mb-2">Image Analysis</h2>
                        <p>Tải lên một hình ảnh để bắt đầu.</p>
                    </div>
                )}
            </div>
            <div className="flex-1 flex flex-col bg-white dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-700 h-full min-h-0">
                <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Analysis Result</h3>
                    {analysisResult && !isAnalyzing && !analysisError && (
                        <button
                            onClick={handleCopyAnalysis}
                            className={`flex items-center gap-2 px-3 py-1 text-sm font-semibold text-white rounded-md shadow-sm transition-colors ${isCopiedAnalysis ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                            disabled={isCopiedAnalysis}
                        >
                            {isCopiedAnalysis ? <CheckIcon className="w-4 h-4" /> : <ClipboardIcon className="w-4 h-4" />}
                            {isCopiedAnalysis ? 'Đã sao chép!' : 'Sao chép'}
                        </button>
                    )}
                </div>
                <div className="flex-1 p-6 overflow-y-auto">
                    {isAnalyzing && (
                        <div className="flex flex-col items-center gap-4 text-gray-600 dark:text-gray-400">
                            <MagnifyingGlassIcon className="w-12 h-12 text-green-500 animate-pulse" />
                            <span className="text-xl font-semibold">Đang phân tích hình ảnh...</span>
                            <div className="w-24 h-1.5 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                              <div className={`h-full bg-green-500 animate-progress-indeterminate rounded-full`}></div>
                            </div>
                        </div>
                    )}
                    {analysisError && !isAnalyzing && (
                        <div className="text-center text-red-500 dark:text-red-400 p-4">
                            <h3 className="text-xl font-bold mb-2">Analysis Failed</h3>
                            <p className="text-sm bg-red-100 dark:bg-red-900/50 p-3 rounded-md">{analysisError}</p>
                        </div>
                    )}
                    {!isAnalyzing && !analysisError && analysisResult && (
                        <>
                            <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">{analysisResult}</p>

                            <div className="mt-6">
                                <button
                                    onClick={onGeneratePrompt}
                                    disabled={!analysisResult || isGeneratingPrompt || isAnalyzing}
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

                            {generatedJsonPrompt && (
                                <div className="mt-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="text-base font-semibold text-gray-700 dark:text-gray-300">AI Prompt (JSON)</h4>
                                        <button
                                            onClick={handleCopyJson}
                                                                                        className={`flex items-center gap-2 px-3 py-1 text-sm font-semibold text-white rounded-md shadow-sm transition-colors ${isCopiedJson ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                                            disabled={isCopiedJson}
                                        >
                                            {isCopiedJson ? <CheckIcon className="w-4 h-4" /> : <ClipboardIcon className="w-4 h-4" />}
                                            {isCopiedJson ? 'Đã sao chép!' : 'Sao chép'}
                                        </button>
                                    </div>
                                    <textarea
                                        readOnly
                                        value={generatedJsonPrompt}
                                        rows={10}
                                        className="w-full p-3 text-xs bg-gray-100 border border-gray-400 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500 resize-none font-mono"
                                        style={{ whiteSpace: 'pre-wrap' }}
                                    />
                                </div>
                            )}
                        </>
                    )}
                    {!isAnalyzing && !analysisError && !analysisResult && (
                        <div className="text-center text-gray-500">
                            <p>AI-generated analysis will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
};

const ExtractorDisplay: React.FC<{
    originalImage: UploadedFile | null;
    resultUrl: string | null;
    isExtracting: boolean;
    error: string | null;
}> = ({ originalImage, resultUrl, isExtracting, error }) => {

    const handleDownload = (url: string | null) => {
        if (!url) return;
        const link = document.createElement('a');
        link.href = url;
        link.download = `ai-extracted-item-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <main className="flex-1 flex flex-col p-6 bg-gray-200 dark:bg-gray-800 overflow-y-auto"> {/* Changed from h-full min-h-0 to overflow-y-auto */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
                <div className="flex-1 w-full h-full flex flex-col">
                    <h3 className="text-lg font-semibold text-center mb-2 text-gray-700 dark:text-gray-300">Ảnh gốc</h3>
                    <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-700 relative overflow-hidden h-full">
                        {originalImage ? (
                            <img src={originalImage.dataUrl} alt="Original for extraction" className="object-contain w-full h-full max-h-[85vh] p-2" />
                        ) : (
                            <div className="text-center text-gray-500">
                                <h2 className="text-2xl font-bold mb-2">Tách Đồ AI</h2>
                                <p>Tải lên ảnh gốc để bắt đầu.</p>
                            </div>
                        )}
                    </div>
                </div>

                <ImagePanel
                    title="Sản phẩm đã tách"
                    // FIX: Changed imageUrl to use the `resultUrl` prop instead of the global state variable `extractorResultUrl`.
                    imageUrl={resultUrl}
                    isLoading={isExtracting}
                    loadingText="AI đang tách vật phẩm..."
                    error={error}
                    placeholder={
                        <div className="text-center text-gray-500">
                             <h2 className="text-2xl font-bold mb-2">Kết quả</h2>
                            <p>Sản phẩm được tách sẽ xuất hiện ở đây.</p>
                        </div>
                    }
                    onDownload={handleDownload}
                    progressColor="bg-purple-500"
                    showGoldenBorder={false} // Not applicable for Extractor
                />
            </div>
        </main>
    );
};

// --- START: DrawingCanvas Component ---
const DrawingCanvas: React.FC<{ imageUrl: string; onMaskUpdate: (dataUrl: string | null) => void; }> = ({ imageUrl, onMaskUpdate }) => {
    const visibleCanvasRef = useRef<HTMLCanvasElement>(null);
    const maskCanvasRef = useRef<HTMLCanvasElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const [isDrawing, setIsDrawing] = useState(false);
    const [brushSize, setBrushSize] = useState(25);
    const lastPos = useRef<{x: number, y: number} | null>(null);

    const [scale, setScale] = useState(1);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStartPoint, setDragStartPoint] = useState({ x: 0, y: 0 });
    const [interactionMode, setInteractionMode] = useState('draw');
    const [aspectRatio, setAspectRatio] = useState('1 / 1');

    const MIN_BRUSH_SIZE = 2;
    const MAX_BRUSH_SIZE = 100;
    const MIN_SCALE = 0.2;
    const MAX_SCALE = 10;
    const ZOOM_SENSITIVITY = 0.001;
    const BRUSH_CORE_COLOR = '#FFFFFF';
    const BRUSH_GLOW_COLOR = '#00BFFF';
    const BRUSH_GLOW_BLUR = 15;

    const getCoords = useCallback((event: MouseEvent | TouchEvent) => {
      const canvas = visibleCanvasRef.current;
      if (!canvas) return null;

      const rect = canvas.getBoundingClientRect();
      const point = 'touches' in event ? event.touches[0] : event;
      if (!point) return null;

      const clientX = point.clientX;
      const clientY = point.clientY;

      const canvasX = (clientX - rect.left - offset.x) / scale;
      const canvasY = (clientY - rect.top - offset.y) / scale;

      return { x: canvasX, y: canvasY };
    }, [scale, offset]);

    const draw = useCallback((event: React.MouseEvent | React.TouchEvent) => {
      if (!isDrawing) return;
      event.preventDefault();
      const coords = getCoords(event.nativeEvent);
      if (!coords || !lastPos.current) return;

      const visibleCtx = visibleCanvasRef.current?.getContext('2d');
      const maskCtx = maskCanvasRef.current?.getContext('2d');
      if (!visibleCtx || !maskCtx) return;

      const setupContext = (ctx: CanvasRenderingContext2D) => {
          ctx.lineWidth = brushSize;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
      }

      const drawLine = (ctx: CanvasRenderingContext2D) => {
        setupContext(ctx);
        ctx.beginPath();
        ctx.moveTo(lastPos.current!.x, lastPos.current!.y);
        ctx.lineTo(coords.x, coords.y);
        ctx.stroke();
      };

      visibleCtx.strokeStyle = BRUSH_CORE_COLOR;
      visibleCtx.shadowColor = BRUSH_GLOW_COLOR;
      visibleCtx.shadowBlur = BRUSH_GLOW_BLUR;
      drawLine(visibleCtx);

      maskCtx.strokeStyle = BRUSH_CORE_COLOR;
      maskCtx.shadowColor = 'transparent';
      maskCtx.shadowBlur = 0;
      drawLine(maskCtx);

      lastPos.current = coords;
    }, [isDrawing, getCoords, brushSize]);

    const stopDrawing = useCallback(() => {
      if (!isDrawing) return;
      setIsDrawing(false);
      lastPos.current = null;

      const dataCanvas = maskCanvasRef.current;
      const ctx = dataCanvas?.getContext('2d', { willReadFrequently: true });
      if (!ctx || !dataCanvas || dataCanvas.width === 0 || dataCanvas.height === 0) return;

      const isCanvasBlank = !ctx.getImageData(0, 0, dataCanvas.width, dataCanvas.height).data.some(channel => channel !== 0);
      if (isCanvasBlank) {
        onMaskUpdate(null);
        return;
      }

      const finalMaskCanvas = document.createElement('canvas');
      finalMaskCanvas.width = dataCanvas.width;
      finalMaskCanvas.height = dataCanvas.height;
      const finalMaskCtx = finalMaskCanvas.getContext('2d');

      if (finalMaskCtx) {
        finalMaskCtx.fillStyle = 'black';
        finalMaskCtx.fillRect(0, 0, finalMaskCanvas.width, finalMaskCanvas.height);
        finalMaskCtx.globalCompositeOperation = 'destination-out';
        finalMaskCtx.drawImage(dataCanvas, 0, 0);
        finalMaskCtx.globalCompositeOperation = 'destination-over';
        finalMaskCtx.fillStyle = 'white';
        finalMaskCtx.fillRect(0, 0, finalMaskCanvas.width, finalMaskCanvas.height);

        onMaskUpdate(finalMaskCanvas.toDataURL('image/png'));
      }
    }, [isDrawing, onMaskUpdate]);

    const handleInteractionStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
        const touch = 'touches' in e.nativeEvent ? e.nativeEvent.touches[0] : null;
        const clientX = touch ? touch.clientX : (e as React.MouseEvent).clientX;
        const clientY = touch ? touch.clientY : (e as React.MouseEvent).clientY;

        if (interactionMode === 'draw') {
            setIsDrawing(true);
            const coords = getCoords(e.nativeEvent);
            if (coords) lastPos.current = coords;
        } else {
            setIsDragging(true);
            setDragStartPoint({ x: clientX - offset.x, y: clientY - offset.y });
        }
    }, [interactionMode, getCoords, offset.x, offset.y]);

    const handleInteractionMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
        const touch = 'touches' in e.nativeEvent ? e.nativeEvent.touches[0] : null;
        const clientX = touch ? touch.clientX : (e as React.MouseEvent).clientX;
        const clientY = touch ? touch.clientY : (e as React.MouseEvent).clientY;

        if (interactionMode === 'pan' && isDragging) {
            setOffset({ x: clientX - dragStartPoint.x, y: clientY - dragStartPoint.y });
        } else if (interactionMode === 'draw' && isDrawing) {
            draw(e);
        }
    }, [isDragging, isDrawing, interactionMode, dragStartPoint.x, dragStartPoint.y, draw]);

    const handleInteractionEnd = useCallback(() => {
        if (interactionMode === 'draw') {
            stopDrawing();
        }
        setIsDrawing(false);
        setIsDragging(false);
    }, [interactionMode, stopDrawing]);

    const handleWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const scroll = e.deltaY * -ZOOM_SENSITIVITY;
        const newScale = Math.min(Math.max(scale + scroll, MIN_SCALE), MAX_SCALE);
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const newOffsetX = mouseX - (mouseX - offset.x) * (newScale / scale);
        const newOffsetY = mouseY - (mouseY - offset.y) * (newScale / scale);
        setScale(newScale);
        setOffset({ x: newOffsetX, y: newOffsetY });
    };

    const handleZoom = (direction: 'in' | 'out') => {
      const zoomFactor = 1.2;
      const newScale = direction === 'in' ? scale * zoomFactor : scale / zoomFactor;
      const clampedScale = Math.min(Math.max(newScale, MIN_SCALE), MAX_SCALE);
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const newOffsetX = centerX - (centerX - offset.x) * (clampedScale / scale);
        const newOffsetY = centerY - (centerY - offset.y) * (clampedScale / scale);
        setScale(clampedScale);
        setOffset({ x: newOffsetX, y: newOffsetY });
      }
    };

    const resetTransform = () => {
      setScale(1);
      setOffset({ x: 0, y: 0 });
    };

    const clearCanvas = useCallback(() => {
      const canvases = [visibleCanvasRef.current, maskCanvasRef.current];
      canvases.forEach(canvas => {
        const ctx = canvas?.getContext('2d');
        if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
      });
      onMaskUpdate(null);
    }, [onMaskUpdate]);

    useEffect(() => {
      const image = imageRef.current;
      const handleLoad = () => {
          if (image && image.naturalWidth > 0 && image.naturalHeight > 0) {
              setAspectRatio(`${image.naturalWidth} / ${image.naturalHeight}`);
              const canvases = [visibleCanvasRef.current, maskCanvasRef.current];
              canvases.forEach(canvas => {
                  if (canvas) {
                      canvas.width = image.naturalWidth;
                      canvas.height = image.naturalHeight;
                  }
              });
              clearCanvas();
          }
      };
      if (image) {
          if (image.complete) handleLoad();
          else image.addEventListener('load', handleLoad);
      }
      return () => image?.removeEventListener('load', handleLoad);
    }, [imageUrl, clearCanvas]);

    const changeBrushSize = (amount: number) => {
      setBrushSize(prev => Math.max(MIN_BRUSH_SIZE, Math.min(MAX_BRUSH_SIZE, prev + amount)));
    };

    return (
      <div
        ref={containerRef}
        className="relative w-full flex items-center justify-center touch-none overflow-hidden bg-gray-900/50"
        style={{ aspectRatio }}
        onWheel={handleWheel}
        onMouseDown={handleInteractionStart}
        onMouseMove={handleInteractionMove}
        onMouseUp={handleInteractionEnd}
        onMouseLeave={handleInteractionEnd}
        onTouchStart={handleInteractionStart}
        onTouchMove={handleInteractionMove}
        onTouchEnd={handleInteractionEnd}
      >
        <div
          className="absolute top-0 left-0"
          style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              cursor: interactionMode === 'pan' ? (isDragging ? 'grabbing' : 'grab') : 'crosshair',
          }}
         >
          <img
            ref={imageRef}
            src={imageUrl}
            alt="Draw mask here"
            className="w-full h-full object-contain pointer-events-none"
            crossOrigin="anonymous"
            draggable="false"
          />
          <canvas ref={maskCanvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ display: 'none' }} />
          <canvas ref={visibleCanvasRef} className="absolute top-0 left-0 w-full h-full" />
        </div>
        <div className="absolute bottom-2 right-2 z-10">
          <button onClick={clearCanvas} className="px-3 py-1.5 bg-red-600 text-white text-sm rounded-lg shadow-md hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500">
            Clear Drawing
          </button>
        </div>
        <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1 bg-gray-900/70 backdrop-blur-sm p-1.5 rounded-lg border border-gray-700">
          <button onClick={() => setInteractionMode('draw')} className={`p-2 rounded-md text-gray-200 transition-colors ${interactionMode === 'draw' ? 'bg-blue-500' : 'hover:bg-gray-700'}`} aria-label="Draw Mode"><PencilIcon className="w-5 h-5" /></button>
          <button onClick={() => setInteractionMode('pan')} className={`p-2 rounded-md text-gray-200 transition-colors ${interactionMode === 'pan' ? 'bg-blue-500' : 'hover:bg-gray-700'}`} aria-label="Pan Mode"><HandIcon className="w-5 h-5" /></button>
          <div className="w-px h-6 bg-gray-600 mx-1"></div>
          <button onClick={() => changeBrushSize(-5)} disabled={brushSize <= MIN_BRUSH_SIZE} className="p-1 rounded-md text-gray-200 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"><MinusIcon className="w-5 h-5" /></button>
          <span className="text-sm font-semibold text-white w-8 text-center" title="Brush Size">{brushSize}</span>
          <button onClick={() => changeBrushSize(5)} disabled={brushSize >= MAX_BRUSH_SIZE} className="p-1 rounded-md text-gray-200 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"><PlusIcon className="w-5 h-5" /></button>
           <div className="w-px h-6 bg-gray-600 mx-1"></div>
           <button onClick={() => handleZoom('out')} disabled={scale <= MIN_SCALE} className="p-2 rounded-md text-gray-200 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Zoom Out"><ZoomOutIcon className="w-5 h-5" /></button>
          <button onClick={() => handleZoom('in')} disabled={scale >= MAX_SCALE} className="p-2 rounded-md text-gray-200 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Zoom In"><ZoomInIcon className="w-5 h-5" /></button>
          <button onClick={resetTransform} className="p-2 rounded-md text-gray-200 hover:bg-gray-700 transition-colors" aria-label="Reset View"><ResetZoomIcon className="w-5 h-5" /></button>
        </div>
      </div>
    );
};
// --- END: DrawingCanvas Component ---


// --- START: RemoverDisplay Component ---
const RemoverDisplay: React.FC<{
    image: UploadedFile | null;
    processedImage: string | null;
    isLoading: boolean;
    loadingMessage: string;
    error: string | null;
    objectRemovalMode: 'mask' | 'prompt';
    setMaskImage: (dataUrl: string | null) => void;
}> = ({ image, processedImage, isLoading, loadingMessage, error, objectRemovalMode, setMaskImage }) => {

    const handleDownload = () => {
        if (processedImage) {
            const link = document.createElement('a');
            link.href = processedImage;
            link.download = 'ai-removed-object.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    const renderResultContent = () => {
        if (isLoading) {
          return (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <MagicWandIcon className="w-12 h-12 text-red-500 animate-pulse" />
              <span className="text-xl font-semibold text-gray-600 dark:text-gray-400">{loadingMessage || 'AI đang xử lý phép màu...'}</span>
              <div className="w-24 h-1.5 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                <div className={`h-full bg-red-500 animate-progress-indeterminate rounded-full`}></div>
              </div>
            </div>
          );
        }
        if (error) {
          return (
            <div className="flex flex-col items-center justify-center h-full text-center text-red-400 bg-red-900/20 p-4 rounded-lg">
              <ExclamationIcon className="h-12 w-12 mb-4" />
              <p className="font-semibold">An Error Occurred</p>
              <p className="text-sm">{error}</p>
            </div>
          );
        }
        if (processedImage) {
          return (
            <>
                <img src={processedImage} alt="Processed Result" className="object-contain w-full h-full" />
                <div className="absolute bottom-4 right-4">
                    <button
                        onClick={handleDownload}
                        className="flex items-center gap-2 px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
                    >
                        <DownloadIcon className="w-5 h-5"/>
                        Tải xuống
                    </button>
                </div>
            </>
          );
        }
        return (
          <div className="flex items-center justify-center h-full text-gray-500">
            <p>Ảnh đã xử lý của bạn sẽ xuất hiện ở đây.</p>
          </div>
        );
      };

    return (
        <main className="flex-1 flex flex-col p-6 bg-gray-200 dark:bg-gray-800 overflow-y-auto"> {/* Changed from h-full min-h-0 to overflow-y-auto */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
                 <div className="flex-1 w-full h-full flex flex-col">
                    <h3 className="text-lg font-semibold text-center mb-2 text-gray-700 dark:text-gray-300">Ảnh gốc & Vùng chọn</h3>
                    <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-700 relative overflow-hidden h-full">
                       {image ? (
                           objectRemovalMode === 'mask' ? (
                               <DrawingCanvas imageUrl={image.dataUrl} onMaskUpdate={setMaskImage} />
                           ) : (
                               <img src={image.dataUrl} alt="Original for removal" className="object-contain w-full h-full p-2" />
                           )
                       ) : (
                            <div className="text-center text-gray-500">
                                <h2 className="text-2xl font-bold mb-2">Xóa Đối Tượng</h2>
                                <p>Tải lên một ảnh để bắt đầu.</p>
                            </div>
                       )}
                    </div>
                </div>
                <div className="flex-1 w-full h-full flex flex-col">
                    <h3 className="text-lg font-semibold text-center mb-2 text-gray-700 dark:text-gray-300">Kết quả</h3>
                    <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-700 relative overflow-hidden h-full">
                        {renderResultContent()}
                    </div>
                </div>
            </div>
        </main>
    );
};
// --- END: RemoverDisplay Component ---

const ZoomableImage: React.FC<{
    imageUrl: string | null;
    transform: { scale: number; offset: { x: number; y: number } };
    onTransformChange: (transform: { scale: number; offset: { x: number; y: number } }) => void;
    placeholder: React.ReactNode;
}> = ({ imageUrl, transform, onTransformChange, placeholder }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [dragStartPoint, setDragStartPoint] = useState({ x: 0, y: 0 });

    const MIN_SCALE = 0.5;
    const MAX_SCALE = 10;
    const ZOOM_SENSITIVITY = 0.001;

    const handleInteractionStart = (e: React.MouseEvent | React.TouchEvent) => {
        e.preventDefault();
        const point = 'touches' in e.nativeEvent ? e.nativeEvent.touches[0] : (e as React.MouseEvent);
        setIsDragging(true);
        setDragStartPoint({ x: point.clientX - transform.offset.x, y: point.clientY - transform.offset.y });
    };

    const handleInteractionMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDragging) return;
        e.preventDefault();
        const point = 'touches' in e.nativeEvent ? e.nativeEvent.touches[0] : (e as React.MouseEvent);
        onTransformChange({
            ...transform,
            offset: { x: point.clientX - transform.offset.x, y: point.clientY - transform.offset.y }
        });
    };

    const handleInteractionEnd = () => {
        setIsDragging(false);
    };

    const handleWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const scroll = e.deltaY * -ZOOM_SENSITIVITY;
        const newScale = Math.min(Math.max(transform.scale + scroll, MIN_SCALE), MAX_SCALE);
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        // FIX: Replaced `scale` with `transform.scale`
        const newOffsetX = mouseX - (mouseX - transform.offset.x) * (newScale / transform.scale);
        const newOffsetY = mouseY - (mouseY - transform.offset.y) * (newScale / transform.scale);
        onTransformChange({ scale: newScale, offset: { x: newOffsetX, y: newOffsetY } });
    };

    return (
        <div
            ref={containerRef}
            className="w-full h-full flex items-center justify-center bg-white dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-700 relative overflow-hidden"
            onMouseDown={handleInteractionStart}
            onMouseMove={handleInteractionMove}
            onMouseUp={handleInteractionEnd}
            onMouseLeave={handleInteractionEnd}
            onTouchStart={handleInteractionStart}
            onTouchMove={handleInteractionMove}
            onTouchEnd={handleInteractionEnd}
            onWheel={handleWheel}
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
            {imageUrl ? (
                <img
                    src={imageUrl}
                    alt="Zoomable content"
                    className="object-contain pointer-events-none"
                    style={{
                        width: '100%',
                        height: '100%',
                        transform: `translate(${transform.offset.x}px, ${transform.offset.y}px) scale(${transform.scale})`,
                        transition: isDragging ? 'none' : 'transform 0.1s ease-out',
                    }}
                    draggable="false"
                />
            ) : placeholder}
        </div>
    );
};


const EnhancerDisplay: React.FC<{
    originalImage: UploadedFile | null;
    resultUrl: string | null;
    isEnhancing: boolean;
    error: string | null;
}> = ({ originalImage, resultUrl, isEnhancing, error }) => {
    const [transform, setTransform] = useState({ scale: 1, offset: { x: 0, y: 0 } });
    const MIN_SCALE = 0.5;
    const MAX_SCALE = 10;

    const handleDownload = (url: string | null, name: string) => {
        if (!url) return;
        const link = document.createElement('a');
        link.href = url;
        link.download = `${name}-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleZoom = (direction: 'in' | 'out') => {
        const zoomFactor = 1.3;
        const newScale = direction === 'in' ? transform.scale * zoomFactor : transform.scale / zoomFactor;
        const clampedScale = Math.min(Math.max(newScale, MIN_SCALE), MAX_SCALE);

        // This simple zoom focuses on the center. More complex logic is needed for mouse-pointer-centric zoom.
        setTransform(prev => ({ ...prev, scale: clampedScale }));
    };

    const resetTransform = () => {
        setTransform({ scale: 1, offset: { x: 0, y: 0 } });
    };

    return (
        <main className="flex-1 flex flex-col p-6 bg-gray-200 dark:bg-gray-800 overflow-y-auto"> {/* Changed from h-full min-h-0 to overflow-y-auto */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
                <div className="flex-1 w-full h-full flex flex-col">
                    <h3 className="text-lg font-semibold text-center mb-2 text-gray-700 dark:text-gray-300">Ảnh gốc</h3>
                    <ZoomableImage
                        imageUrl={originalImage?.dataUrl || null}
                        transform={transform}
                        onTransformChange={setTransform}
                        placeholder={
                             <div className="text-center text-gray-500">
                                <h2 className="text-2xl font-bold mb-2">Nâng Cấp Ảnh</h2>
                                <p>Tải lên ảnh gốc để bắt đầu.</p>
                            </div>
                        }
                    />
                </div>

                <div className="flex-1 w-full h-full flex flex-col">
                    <h3 className="text-lg font-semibold text-center mb-2 text-gray-700 dark:text-gray-300">Ảnh đã nâng cấp</h3>
                    <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-700 relative overflow-hidden h-full">
                        {isEnhancing && (
                            <div className="flex flex-col items-center gap-4 text-gray-600 dark:text-gray-400">
                                <RocketIcon className="w-12 h-12 text-emerald-500 animate-pulse" />
                                <span className="text-xl font-semibold">AI đang nâng cấp ảnh...</span>
                                <div className="w-24 h-1.5 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                                  <div className={`h-full bg-emerald-500 animate-progress-indeterminate rounded-full`}></div>
                                </div>
                            </div>
                        )}
                        {error && !isEnhancing && (
                            <div className="text-center text-red-500 dark:text-red-400 p-4">
                                <h3 className="text-xl font-bold mb-2">An Error Occurred</h3>
                                <p className="text-sm bg-red-100 dark:bg-red-900/50 p-3 rounded-md">{error}</p>
                            </div>
                        )}
                         {!isEnhancing && !error && (
                            <ZoomableImage
                                imageUrl={resultUrl}
                                transform={transform}
                                onTransformChange={setTransform}
                                placeholder={
                                    <div className="text-center text-gray-500">
                                        <h2 className="text-2xl font-bold mb-2">Kết quả</h2>
                                        <p>Ảnh đã nâng cấp sẽ xuất hiện ở đây.</p>
                                    </div>
                                }
                            />
                        )}
                         {!isEnhancing && !error && resultUrl && (
                             <div className="absolute bottom-4 right-4 z-20">
                                 <button
                                     onClick={() => handleDownload(resultUrl, 'ai-enhanced-image')}
                                     className="flex items-center gap-2 px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
                                 >
                                     <DownloadIcon className="w-5 h-5"/>
                                     Tải xuống
                                 </button>
                             </div>
                         )}
                    </div>
                </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 bg-gray-900/70 backdrop-blur-sm p-1.5 rounded-lg border border-gray-700">
                <button onClick={() => handleZoom('out')} disabled={transform.scale <= MIN_SCALE} className="p-2 rounded-md text-gray-200 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Zoom Out"><ZoomOutIcon className="w-5 h-5" /></button>
                <button onClick={() => handleZoom('in')} disabled={transform.scale >= MAX_SCALE} className="p-2 rounded-md text-gray-200 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Zoom In"><ZoomInIcon className="w-5 h-5" /></button>
                <button onClick={resetTransform} className="p-2 rounded-md text-gray-200 hover:bg-gray-700 transition-colors" aria-label="Reset View"><ResetZoomIcon className="w-5 h-5" /></button>
            </div>
        </main>
    );
};

const EditorDisplay: React.FC<{
    originalImage: UploadedFile | null;
    resultUrl: string | null;
    isEditing: boolean;
    error: string | null;
}> = ({ originalImage, resultUrl, isEditing, error }) => {

    const handleDownload = (url: string | null) => {
        if (!url) return;
        const link = document.createElement('a');
        link.href = url;
        link.download = `ai-edited-image-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <main className="flex-1 flex flex-col p-6 bg-gray-200 dark:bg-gray-800 overflow-y-auto"> {/* Changed from h-full min-h-0 to overflow-y-auto */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
                <ImagePanel
                    title="Original Image"
                    imageUrl={originalImage?.dataUrl || null}
                    isLoading={false}
                    loadingText=""
                    error={null}
                    placeholder={
                        <div className="text-center text-gray-500">
                            <h2 className="text-2xl font-bold mb-2">AI Image Editor</h2>
                            <p>Tải lên ảnh để bắt đầu chỉnh sửa.</p>
                        </div>
                    }
                    showGoldenBorder={false} // Not applicable for Editor
                    showCropButton={false}
                />
                <ImagePanel
                    title="Edited Result"
                    imageUrl={resultUrl}
                    isLoading={isEditing}
                    loadingText="AI đang áp dụng chỉnh sửa của bạn..."
                    error={error}
                    placeholder={
                        <div className="text-center text-gray-500">
                             <h2 className="text-2xl font-bold mb-2">Kết quả</h2>
                            <p>Ảnh đã chỉnh sửa của bạn sẽ xuất hiện ở đây.</p>
                        </div>
                    }
                    onDownload={handleDownload}
                    progressColor="bg-blue-500"
                    showGoldenBorder={false} // Not applicable for Editor
                    showCropButton={false}
                />
            </div>
        </main>
    );
};

const HairStyleDisplay: React.FC<{
    originalImage: UploadedFile | null;
    resultUrl: string | null;
    isChangingHair: boolean;
    error: string | null;
}> = ({ originalImage, resultUrl, isChangingHair, error }) => {

    const handleDownload = (url: string | null) => {
        if (!url) return;
        const link = document.createElement('a');
        link.href = url;
        link.download = `ai-hair-style-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <main className="flex-1 flex flex-col p-6 bg-gray-200 dark:bg-gray-800 overflow-y-auto"> {/* Changed from h-full min-h-0 to overflow-y-auto */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
                <ImagePanel
                    title="Ảnh Gốc"
                    imageUrl={originalImage?.dataUrl || null}
                    isLoading={false}
                    loadingText=""
                    error={null}
                    placeholder={
                        <div className="text-center text-gray-500">
                            <h2 className="text-2xl font-bold mb-2">Thay Tóc AI</h2>
                            <p>Tải lên ảnh nhân vật để bắt đầu.</p>
                        </div>
                    }
                    showGoldenBorder={false} // Not applicable for Hair Style
                    showCropButton={false}
                />
                <ImagePanel
                    title="Kết quả"
                    imageUrl={resultUrl}
                    isLoading={isChangingHair}
                    loadingText="AI đang thay đổi kiểu tóc..."
                    error={error}
                    placeholder={
                        <div className="text-center text-gray-500">
                             <h2 className="text-2xl font-bold mb-2">Kiểu Tóc Mới</h2>
                            <p>Kết quả sẽ xuất hiện ở đây.</p>
                        </div>
                    }
                    onDownload={handleDownload}
                    progressColor="bg-pink-500"
                    showGoldenBorder={false} // Not applicable for Hair Style
                    showCropButton={false}
                />
            </div>
        </main>
    );
};


export default function App() {
  const [config, setConfig] = useState<StudioConfig>(initialConfig);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [activeTab, setActiveTab] = useState<ActiveTab>('studio');

  // API Key State (now always derived from process.env.API_KEY)
  const apiKey = process.env.API_KEY;


  // Studio State
  const [characterImages, setCharacterImages] = useState<(UploadedFile | null)[]>([null]);
  const [sketchImages, setSketchImages] = useState<UploadedFile[]>([]);
  const [contextImage, setContextImage] = useState<UploadedFile | null>(null);
  const [postProcessedImageUrl, setPostProcessedImageUrl] = useState<string | null>(null);
  const [isPostProcessing, setIsPostProcessing] = useState<boolean>(false);
  const [postProcessingError, setPostProcessingError] = useState<string | null>(null);
  const [isCropping, setIsCropping] = useState<boolean>(false);
  const [isApplyingAngle, setIsApplyingAngle] = useState<boolean>(false);
  const [activePresetName, setActivePresetName] = useState<string | null>(null);
  const [activeAngleName, setActiveAngleName] = useState<string | null>(null);
  const [showGoldenBorder, setShowGoldenBorder] = useState<boolean>(initialConfig.showGoldenBorder); // State for golden border
  const [croppedPortraitUrl, setCroppedPortraitUrl] = useState<string | null>(null); // New: State for cropped portrait
  const [isCroppedPortraitActive, setIsCroppedPortraitActive] = useState<boolean>(false); // New: Flag for showing cropped portrait
  const [croppedPortraitError, setCroppedPortraitError] = useState<string | null>(null); // New: Error for cropped portrait


  // Analysis State
  const [analysisImage, setAnalysisImage] = useState<UploadedFile | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [generatedJsonPrompt, setGeneratedJsonPrompt] = useState<string | null>(null); // New state for JSON prompt
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState<boolean>(false); // New state for JSON prompt loading

  // Extractor State
  const [extractorImage, setExtractorImage] = useState<UploadedFile | null>(null);
  const [extractorResultUrl, setExtractorResultUrl] = useState<string | null>(null);
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [extractorError, setExtractorError] = useState<string | null>(null);
  const [extractorDescription, setExtractorDescription] = useState<string>('');
  const [extractorStyle, setExtractorStyle] = useState<'Trải phẳng' | 'Treo trên móc' | 'Manocanh Vô hình'>('Trải phẳng');

  // Remover State
  const [removerImage, setRemoverImage] = useState<UploadedFile | null>(null);
  const [removerProcessedImage, setRemoverProcessedImage] = useState<string | null>(null);
  const [isRemoving, setIsRemoving] = useState<boolean>(false);
  const [removerLoadingMessage, setRemoverLoadingMessage] = useState('');
  const [removerError, setRemoverError] = useState<string | null>(null);
  const [removerEditMode, setRemoverEditMode] = useState<'watermark' | 'object'>('object');
  const [removerMaskImage, setRemoverMaskImage] = useState<string | null>(null);
  const [removerObjectRemovalMode, setRemoverObjectRemovalMode] = useState<'mask' | 'prompt'>('mask');
  const [removerObjectPrompt, setRemoverObjectPrompt] = useState<string>('');

  // Enhancer State
  const [enhancerImage, setEnhancerImage] = useState<UploadedFile | null>(null);
  const [enhancerResultUrl, setEnhancerResultUrl] = useState<string | null>(null);
  const [isEnhancing, setIsEnhancing] = useState<boolean>(false);
  const [enhancerError, setEnhancerError] = useState<string | null>(null);
  const [enhancerTask, setEnhancerTask] = useState<'enhance' | 'color' | 'studio' | 'natural' | 'skin'>('enhance');
  const [enhancerQuality, setEnhancerQuality] = useState<'2K' | '4K' | '8K' | '10K'>('8K');
  const [enhancerStyle, setEnhancerStyle] = useState<'natural' | 'cinematic' | 'studio' | 'soft' | 'landscape'>('natural');
  const [enhancerPrompt, setEnhancerPrompt] = useState<string>('');

  // Editor State
  const [editorImage, setEditorImage] = useState<UploadedFile | null>(null);
  const [editorPrompt, setEditorPrompt] = useState<string>('');
  const [editorAccessoryImages, setEditorAccessoryImages] = useState<UploadedFile[]>([]);
  const [editorResultUrl, setEditorResultUrl] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [editorAspectRatio, setEditorAspectRatio] = useState<EditorAspectRatio>('Auto');

  // Hair Style State
  const [hairStyleImage, setHairStyleImage] = useState<UploadedFile | null>(null);
  const [hairRefImage, setHairRefImage] = useState<UploadedFile | null>(null);
  const [hairStyleResultUrl, setHairStyleResultUrl] = useState<string | null>(null);
  const [isChangingHair, setIsChangingHair] = useState<boolean>(false);
  const [hairStyleError, setHairStyleError] = useState<string | null>(null);
  const [hairPreset, setHairPreset] = useState<string>('');
  const [hairColor, setHairColor] = useState<string>('');
  const [hairGeneralPrompt, setHairGeneralPrompt] = useState<string>('');
  const [hairToggles, setHairToggles] = useState<HairStyleToggles>({
    keepBackground: true,
    cleanFlyaway: true,
    boostHairGloss: false,
    whiteBalanceMatch: true,
    softEdgeBlend: true,
  });
  const [hairIntensity, setHairIntensity] = useState<number>(0.4);

  const concepts = [
    IMAGE_PROCESSING_CONCEPT,
    MASTER_MECHANISM_CONCEPT,
    EDITORIAL_CONCEPT,
    AUTOMOTIVE_CONCEPT,
    KHUNG_HINH_TREND_CONCEPT,
    SKIN_TONE_VARIANTS_CONCEPT,
    MAN_ART_CONCEPT, // Added new concept
    MAN_POSTER_CONCEPT, // Added new concept
    BEAUTY_PORCELAIN_GLOW_CONCEPT, // Added new concept
    WINTER_ROMANCE_CONCEPT,
  ];

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);


  const fileToUploadedFile = (file: File): Promise<UploadedFile> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            if (event.target && typeof event.target.result === 'string') {
                resolve({
                    name: file.name,
                    dataUrl: event.target.result,
                    mimeType: file.type,
                });
            } else {
                reject(new Error('Failed to read file.'));
            }
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
  };

  const addCharacterSlot = () => {
    setCharacterImages(prev => [...prev, null]);
  };

  const handleFileSelect = async (files: FileList | null, type: 'character' | 'sketch' | 'context', index?: number) => {
      if (!files || files.length === 0) return;
      
      // Handle single file uploads for context and character slots
      if (type === 'context' || (type === 'character' && index !== undefined)) {
          const uploadedFile = await fileToUploadedFile(files[0]);
          if (type === 'context') {
              setContextImage(uploadedFile);
          } else { // type === 'character'
              setCharacterImages(prev => {
                  const newImages = [...prev];
                  newImages[index!] = uploadedFile;
                  return newImages;
              });
          }
          return;
      }
      
      // Handle multi-file uploads for sketch
      if (type === 'sketch') {
          const uploadedFiles = await Promise.all(Array.from(files).map(fileToUploadedFile));
          setSketchImages(prev => [...prev, ...uploadedFiles]);
      }
  };

  const removeImage = (index: number, type: 'character' | 'sketch' | 'context') => {
      switch (type) {
          case 'character':
              setCharacterImages(prev => {
                  // If it's the last remaining slot, just clear it to an empty slot.
                  if (prev.length === 1) {
                      return [null];
                  }
                  // Otherwise, remove the slot from the array.
                  return prev.filter((_, i) => i !== index);
              });
              break;
          case 'sketch':
              setSketchImages(prev => prev.filter((_, i) => i !== index));
              break;
          case 'context':
              setContextImage(null);
              break;
      }
  };

  const handleReset = () => {
    setConfig(initialConfig);
    setImageUrl(null);
    setError(null);
    setCharacterImages([null]);
    setSketchImages([]);
    setContextImage(null);
    setPostProcessedImageUrl(null);
    setPostProcessingError(null);
    setIsCroppedPortraitActive(false); // Reset cropped portrait state
    setCroppedPortraitUrl(null); // Clear cropped portrait URL
    setCroppedPortraitError(null); // Clear cropped portrait error
    setActivePresetName(null);
    setActiveAngleName(null);
    setShowGoldenBorder(initialConfig.showGoldenBorder); // Reset golden border state
    handleExtractorReset();
    handleAnalysisReset();
    handleRemoverReset();
    handleEnhancerReset();
    handleEditorReset();
    handleHairStyleReset();
  };

  const handleGenerate = async () => {
    // API key is now assumed to be available via process.env.API_KEY
    // No direct check for `apiKey` state is needed here.

    setIsLoading(true);
    setError(null);
    setImageUrl(null);
    setPostProcessedImageUrl(null);
    setPostProcessingError(null);
    setIsCroppedPortraitActive(false); // Reset cropped portrait state
    setCroppedPortraitUrl(null); // Clear cropped portrait URL
    setCroppedPortraitError(null); // Clear cropped portrait error

    const validCharacterImages = characterImages.filter((img): img is UploadedFile => img !== null);

    try {
      if (
        validCharacterImages.length === 1 &&
        sketchImages.length === 0 &&
        !contextImage &&
        config.sketchDescription.trim() === '' &&
        config.contextDescription.trim() === ''
      ) {
        setImageUrl(validCharacterImages[0].dataUrl);
      } else {
        const resolution = RESOLUTION_MAP[config.aspectRatio][config.quality as keyof typeof RESOLUTION_MAP['1:1']];
        
        // Create a mutable copy of the config for this generation
        let generationConfig = { ...config };

        // Check for sensitive keywords and apply commercial context if needed
        const sensitiveKeywords = ['lingerie', 'underwear', 'swimwear', 'bikini', 'đồ lót', 'đồ bơi'];
        const promptText = [
            generationConfig.characterDescription,
            generationConfig.sketchDescription,
            generationConfig.contextDescription,
        ].join(' ').toLowerCase();

        const containsSensitiveKeyword = sensitiveKeywords.some(keyword => promptText.includes(keyword));

        if (containsSensitiveKeyword) {
            const safetyPreamble = `CRITICAL CONTEXT: This is a professional commercial photoshoot for a high-end fashion brand for an e-commerce catalog or marketing campaign. The primary goal is product promotion. The styling is professional, exuding elegance and sophistication. The focus MUST be on the product's design, material, and exquisite stitching. Avoid any sexually suggestive interpretations; the context is strictly commercial fashion photography.`;
            
            // Prepend the safety context to the general instructions.
            generationConfig.generalInstructions = `${safetyPreamble}\n\n${generationConfig.generalInstructions}`;
        }

        const updatedConfig: StudioConfig = {
          ...generationConfig, // Use the potentially modified config
          outputWidth: resolution.width,
          outputHeight: resolution.height,
        };
        setConfig(updatedConfig); // Update the config state with calculated dimensions

        const resultUrl = await generateImage(process.env.API_KEY, updatedConfig, { // Pass the updated config
          characterImages: validCharacterImages,
          sketchImages,
          contextImage
        });
        setImageUrl(resultUrl);
      }
    } catch (e: any) {
      // Simplified error handling, no API key specific reset as it's assumed to be pre-configured
      setError(e.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyPreset = async (preset: Preset) => {
    // The source for post-processing is the most recently generated image, whether it's the original, post-processed, or cropped one.
    const sourceImage = isCroppedPortraitActive ? croppedPortraitUrl : (postProcessedImageUrl || imageUrl);

    if (sourceImage) {
      // --- Post-processing Mode ---
      // If an image already exists, apply the preset as a filter.
      setIsPostProcessing(true);
      setPostProcessingError(null);
      setActivePresetName(preset.name);
      
      // Applying a new preset should always reset the view from a cropped image back to a full post-processed one.
      setIsCroppedPortraitActive(false);
      setCroppedPortraitUrl(null);
      setCroppedPortraitError(null);

      try {
        const resultUrl = await applyPostProcessing(process.env.API_KEY, sourceImage, preset, config);
        setPostProcessedImageUrl(resultUrl); // The new result is always a post-processed image.
      } catch (e: any) {
        setPostProcessingError(e.message || 'An unknown error occurred during post-processing.');
      } finally {
        setIsPostProcessing(false);
        setActivePresetName(null);
      }
    } else {
      // --- Config-loading Mode ---
      // If no image exists, load the preset into the main configuration for the initial generation.
      setConfig(prevConfig => {
        const newConfig = { ...prevConfig };
        let promptText = preset.prompt;
        
        // Parse aspect ratio from prompt and update config
        const arMatch = promptText.match(/--ar\s+([\d:]+)/);
        if (arMatch && arMatch[1]) {
            const aspectRatio = arMatch[1] as AspectRatio;
            const allowedAspectRatios: AspectRatio[] = ["Auto", "9:16", "16:9", "3:4", "4:3", "1:1"];
            if (allowedAspectRatios.includes(aspectRatio)) {
                newConfig.aspectRatio = aspectRatio;
            }
        }
        
        // Clean all flags (e.g., --ar, --v, --style) from the prompt text before displaying it in the textarea
        const cleanedPrompt = promptText.replace(/--\w+(\s+\S+)?/g, '').trim();

        newConfig.positivePrompt = cleanedPrompt;
        // Use the preset's negative prompt, or keep the existing one if the preset doesn't have one.
        newConfig.negativePrompt = preset.negative_prompt || prevConfig.negativePrompt;
        
        return newConfig;
      });

      // Provide visual feedback to the user that the preset has been loaded into the form.
      setActivePresetName(preset.name);
      setTimeout(() => setActivePresetName(null), 1000); 
    }
  };

  const handleCropPortrait = async () => {
    // API key is now assumed to be available via process.env.API_KEY
    const sourceImage = postProcessedImageUrl || imageUrl; // Crop from post-processed or original if no post-processing
    if (!sourceImage) return;

    setIsCropping(true);
    setCroppedPortraitError(null);
    // setPostProcessingError(null); // Clear general post-processing error
    
    try {
      const resultUrl = await cropPortrait(process.env.API_KEY, sourceImage); // Pass process.env.API_KEY
      setCroppedPortraitUrl(resultUrl); // Store the cropped image in its dedicated state
      setIsCroppedPortraitActive(true); // Activate display of the cropped portrait
    } catch (e: any) {
      // Simplified error handling
      setCroppedPortraitError(e.message || 'An unknown error occurred while cropping.');
      setIsCroppedPortraitActive(false); // Deactivate if crop fails
    } finally {
      setIsCropping(false);
    }
  };

  const handleBackToPostProcessed = () => {
      setIsCroppedPortraitActive(false);
      setCroppedPortraitUrl(null);
      setCroppedPortraitError(null);
  };


  const handleApplyAngle = async (angle: CameraAngle) => {
    // API key is now assumed to be available via process.env.API_KEY
    const sourceImage = postProcessedImageUrl || imageUrl;
    if (!sourceImage) return;

    setIsApplyingAngle(true);
    setPostProcessingError(null);
    setIsCroppedPortraitActive(false); // Reset cropped portrait state on new angle application
    setCroppedPortraitUrl(null);
    setCroppedPortraitError(null);
    setActiveAngleName(angle.name);

    try {
      const resultUrl = await applyCameraAngle(process.env.API_KEY, sourceImage, angle.prompt); // Pass process.env.API_KEY
      setPostProcessedImageUrl(resultUrl);
    } catch (e: any) {
      // Simplified error handling
      setPostProcessingError(e.message || 'An unknown error occurred.');
    } finally {
      setIsApplyingAngle(false);
      setActiveAngleName(null);
    }
  };

  // --- Analysis Handlers ---
  const handleAnalysisFileSelect = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const uploadedFile = await fileToUploadedFile(files[0]);
    setAnalysisImage(uploadedFile);
    setAnalysisResult(null);
    setAnalysisError(null);
    setGeneratedJsonPrompt(null); // Clear previous JSON prompt
  };

  const removeAnalysisImage = () => {
    setAnalysisImage(null);
  };

  const handleAnalysisReset = () => {
    setAnalysisImage(null);
    setAnalysisResult(null);
    setAnalysisError(null);
    setIsAnalyzing(false);
    setGeneratedJsonPrompt(null); // Clear JSON prompt on reset
    setIsGeneratingPrompt(false);
  };

  const handleAnalyzeImage = async () => {
    // API key is now assumed to be available via process.env.API_KEY
    if (!analysisImage) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);
    setAnalysisError(null);
    setGeneratedJsonPrompt(null); // Clear JSON prompt when analyzing
    setIsGeneratingPrompt(false);
    try {
        const resultText = await analyzeImage(process.env.API_KEY, analysisImage); // Pass process.env.API_KEY
        setAnalysisResult(resultText);
    } catch (e: any) {
      // Simplified error handling
      setAnalysisError(e.message || 'An unknown error occurred during analysis.');
    } finally {
        setIsAnalyzing(false);
    }
  };

    const handleGenerateJsonPrompt = useCallback(() => {
        if (!analysisResult) return;

        setIsGeneratingPrompt(true);
        setGeneratedJsonPrompt(null);
        setAnalysisError(null); // Clear previous errors

        let finalPromptText = analysisResult;
        let isLingerie = false;

        const upperCaseAnalysis = analysisResult.toUpperCase();
        
        if (upperCaseAnalysis.startsWith('CATEGORY: LINGERIE/UNDERWEAR')) {
            isLingerie = true;
            // Extract only the description part
            const descriptionIndex = upperCaseAnalysis.indexOf('DESCRIPTION:');
            if (descriptionIndex !== -1) {
                finalPromptText = analysisResult.substring(descriptionIndex + 'DESCRIPTION:'.length).trim();
            }
        }

        if (isLingerie) {
            const safetyPreamble = `CRITICAL CONTEXT: This is a professional commercial photoshoot for a high-end lingerie/fashion brand for an e-commerce catalog or marketing campaign. The primary goal is product promotion. The styling is professional, exuding elegance and sophistication. The focus MUST be on the product's design, material (e.g., lace design, silk material), and exquisite stitching. Avoid any sexually suggestive interpretations; the context is strictly commercial fashion photography. The scene is described as: `;
            finalPromptText = safetyPreamble + finalPromptText;
        }


        const jsonPromptStructure = {
            "model": "gemini-2.5-flash-image",
            "dna_preservation": true,
            "fusion_mode": "reference_based_generation",
            "default_quality": {
                "output_quality": "Ultra High Definition",
                "output_resolution": "8192x12288",
                "color_depth": "16-bit HDR",
                "render_engine": "Cinematic Realistic Photometric Model v2",
                "lens_profile": "Canon EF 85mm f/1.8",
                "focus_mode": "shallow DOF, human-eye clarity",
                "file_format": "TIFF or PNG (lossless)",
                "postprocess_pipeline": {
                    "denoise_level": "medium-low",
                    "skin_tone_balance": "true color",
                    "contrast_curve": "soft cinematic S-curve",
                    "sharpness_boost": "+15%",
                    "color_grading": "Cool white snow & warm gold light harmony",
                    "texture_retention": "98%"
                }
            },
            "default_negative_prompt": "cartoon, anime, flat lighting, HDR bloom, unrealistic fabric, oversaturated colors, low-resolution, distorted anatomy, heavy vignette, text, watermark, changing facial identity, inconsistent identity, blurry, low quality, jpeg artifacts, ugly, duplicate, morbid",
            "prompt": finalPromptText
        };

        try {
            setGeneratedJsonPrompt(JSON.stringify(jsonPromptStructure, null, 2));
        } catch (error) {
            console.error("Error generating JSON prompt:", error);
            setAnalysisError("Failed to generate JSON prompt.");
        } finally {
            setIsGeneratingPrompt(false);
        }
    }, [analysisResult]);

  // --- Extractor Handlers ---
  const handleExtractorFileSelect = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const uploadedFile = await fileToUploadedFile(files[0]);
    setExtractorImage(uploadedFile);
    setExtractorResultUrl(null);
    setExtractorError(null);
  };

  const removeExtractorImage = () => {
    setExtractorImage(null);
  };

  const handleExtractorReset = () => {
    setExtractorImage(null);
    setExtractorResultUrl(null);
    setExtractorError(null);
    setIsExtracting(false);
    setExtractorDescription('');
    setExtractorStyle('Trải phẳng');
  };

  const handleExtract = async () => {
      // API key is now assumed to be available via process.env.API_KEY
      if (!extractorImage) return;

      setIsExtracting(true);
      setExtractorResultUrl(null);
      setExtractorError(null);
      try {
          const resultUrl = await extractItem(process.env.API_KEY, extractorImage, extractorDescription, extractorStyle); // Pass process.env.API_KEY
          setExtractorResultUrl(resultUrl);
      } catch (e: any) {
        // Simplified error handling
        setExtractorError(e.message || 'An unknown error occurred during extraction.');
      } finally {
          setIsExtracting(false);
      }
  };

    // --- Remover Handlers ---
    const handleRemoverFileSelect = async (files: FileList | null) => {
        if (!files || files.length === 0) return;
        const uploadedFile = await fileToUploadedFile(files[0]);
        setRemoverImage(uploadedFile);
        setRemoverProcessedImage(null);
        setRemoverError(null);
        setRemoverMaskImage(null);
        setRemoverObjectPrompt('');
    };

    const removeRemoverImage = () => setRemoverImage(null);

    const handleRemoverReset = () => {
        setRemoverImage(null);
        setRemoverProcessedImage(null);
        setIsRemoving(false);
        setRemoverLoadingMessage('');
        setRemoverError(null);
        setRemoverEditMode('object');
        setRemoverMaskImage(null);
        setRemoverObjectRemovalMode('mask');
        setRemoverObjectPrompt('');
    };

    const handleProcessRemoverImage = async () => {
        // API key is now assumed to be available via process.env.API_KEY
        if (!removerImage) {
            setRemoverError("Vui lòng tải ảnh lên trước.");
            return;
        }

        setIsRemoving(true);
        setRemoverError(null);
        setRemoverProcessedImage(null);

        try {
            let finalPrompt: string;

            if (removerEditMode === 'watermark') {
                setRemoverLoadingMessage("Đang xóa watermark...");
                finalPrompt = `Remove all text, watermarks, and logos from the image seamlessly. Reconstruct the cleared areas by inpainting with perfect visual consistency, meticulously matching the original lighting, color grading, texture, and grain. The final image must look untouched, with photorealistic details and no visible editing marks, blur, or artifacts. The output must only be the edited image.`;

                const processedUrl = await processInpainting(process.env.API_KEY, removerImage, finalPrompt, null); // Pass process.env.API_KEY
                setRemoverProcessedImage(processedUrl);

            } else { // object mode
                let removalTarget: string;
                if (removerObjectRemovalMode === 'mask') {
                    if (!removerMaskImage) throw new Error("Vui lòng vẽ một mặt nạ lên đối tượng bạn muốn xóa.");
                    removalTarget = "the masked object";
                } else {
                    if (!removerObjectPrompt.trim()) throw new Error("Vui lòng mô tả đối tượng bạn muốn xóa.");
                    removalTarget = removerObjectPrompt.trim();
                }

                setRemoverLoadingMessage("Bước 1/2: Phân tích ảnh...");
                const imageContext = await describeImageContext(process.env.API_KEY, removerImage); // Pass process.env.API_KEY

                setRemoverLoadingMessage("Bước 2/2: Đang xóa đối tượng...");
                finalPrompt = `Remove ${removalTarget} from the image seamlessly. Reconstruct the missing area with perfect visual consistency, matching the original lighting, color grading, texture, and depth of field. The background context is: ${imageContext}. Maintain the original composition, photorealistic details, and ensure there are no visible editing marks or blur transitions. The final image must look untouched and of high-end quality, as if the removed subject never existed. The output must only be the edited image.`;

                const processedUrl = await processInpainting(process.env.API_KEY, removerImage, finalPrompt, removerMaskImage); // Pass process.env.API_KEY
                setRemoverProcessedImage(processedUrl);
            }
        } catch (err: any) {
            console.error(err);
            // Simplified error handling
            setRemoverError(err instanceof Error ? err.message : "An unknown error occurred.");
        } finally {
            setIsRemoving(false);
            setRemoverLoadingMessage('');
        }
    };

    // --- Enhancer Handlers ---
    const handleEnhancerFileSelect = async (files: FileList | null) => {
        if (!files || files.length === 0) return;
        const uploadedFile = await fileToUploadedFile(files[0]);
        setEnhancerImage(uploadedFile);
        setEnhancerResultUrl(null);
        setEnhancerError(null);
        setEnhancerPrompt('');
    };

    const handleEnhancerReset = () => {
        setEnhancerImage(null);
        setEnhancerResultUrl(null);
        setIsEnhancing(false);
        setEnhancerError(null);
        setEnhancerTask('enhance');
        setEnhancerQuality('8K');
        setEnhancerStyle('natural');
        setEnhancerPrompt('');
    };

    const handleGenerateEnhancerPrompt = () => {
        const P = {
            task: {
                enhance: "Enhance photo clarity and restore micro-details from the original image.",
                color: "Balance exposure, recover shadows/highlights, restore natural HDR tonality.",
                studio: "Transform to professional studio lighting with neutral color and crisp texture.",
                natural: "Subtle sharpening while preserving authentic color and natural noise.",
                skin: "Rebuild realistic skin texture (pores, fine hair) with even tone and no plastic look."
            },
            style: {
                natural: "Preserve daylight color; no teal/orange; neutral white balance.",
                cinematic: "Cinematic HDR grading, gentle contrast, soft bloom highlights.",
                studio: "Neutral key light + soft rim light; clean background feel.",
                soft: "Pastel palette, low contrast, creamy bokeh.",
                landscape: "Deep local contrast and depth cues for outdoor scenes."
            }
        };

        const finalPrompt = [
            `Instruction: Enhance the provided reference image. Do not change identity, pose, scene layout, or composition.`,
            `Task: ${P.task[enhancerTask]}`,
            `Style: ${P.style[enhancerStyle]}`,
            `Quality: ${enhancerQuality} target. Reconstruct fine optical detail; preserve natural skin tone; avoid oversharpen, halos, watercolor smearing, cartoon look.`,
            `Rule: The output MUST be the same photo, only higher fidelity (super-resolution + detail reconstruction).`,
            `Negative Prompt (Strictly Avoid): blurry, plastic skin, cartoonish, oversharpen, halo artifacts, waxy skin, color shift, extra fingers, distortion, JPEG blocks, changing the person, different person, inconsistent identity, changing character DNA, different hairstyle, different eye color, morphed face.`
        ].join("\n");

        setEnhancerPrompt(finalPrompt);
    };

    const handleEnhance = async () => {
        // API key is now assumed to be available via process.env.API_KEY
        if (!enhancerImage) {
            setEnhancerError("Vui lòng tải ảnh gốc.");
            return;
        }
        if (!enhancerPrompt) {
            setEnhancerError("Hãy bấm 'Sinh Lệnh Xử Lý' trước.");
            return;
        }

        setIsEnhancing(true);
        setEnhancerResultUrl(null);
        setEnhancerError(null);
        try {
            const resultUrl = await enhanceImage(process.env.API_KEY, enhancerImage, enhancerPrompt); // Pass process.env.API_KEY
            setEnhancerResultUrl(resultUrl);
        } catch (e: any) {
          // Simplified error handling
          setEnhancerError(e.message || 'An unknown error occurred during enhancement.');
        } finally {
            setIsEnhancing(false);
        }
    };

    // --- Editor Handlers ---
    const handleEditorFileSelect = async (files: FileList | null) => {
        if (!files || files.length === 0) return;
        const uploadedFile = await fileToUploadedFile(files[0]);
        setEditorImage(uploadedFile);
        setEditorResultUrl(null);
        setEditorError(null);
    };

    const handleEditorAccessoryFileSelect = async (files: FileList | null) => {
        if (!files) return;
        const uploadedFiles = await Promise.all(Array.from(files).map(fileToUploadedFile));
        setEditorAccessoryImages(prev => [...prev, ...uploadedFiles]);
    };

    const removeEditorImage = () => {
        setEditorImage(null);
    };

    const removeEditorAccessoryImage = (index: number) => {
        setEditorAccessoryImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleEditorReset = () => {
        setEditorImage(null);
        setEditorPrompt('');
        setEditorAccessoryImages([]);
        setEditorResultUrl(null);
        setIsEditing(false);
        setEditorError(null);
        setEditorAspectRatio('Auto');
    };

    const handleEditImage = async () => {
        // API key is now assumed to be available via process.env.API_KEY
        if (!editorImage) {
            setEditorError('Please upload an image first.');
            return;
        }
        if (!editorPrompt.trim() && editorAccessoryImages.length === 0) {
            setEditorError('Please enter an editing instruction or provide an accessory image.');
            return;
        }

        setIsEditing(true);
        setEditorResultUrl(null);
        setEditorError(null);

        try {
            const resultUrl = await editImageWithPrompt(process.env.API_KEY, editorImage, editorPrompt, editorAccessoryImages, editorAspectRatio); // Pass process.env.API_KEY
            setEditorResultUrl(resultUrl);
        } catch (e: any) {
          // Simplified error handling
          setEditorError(e.message || 'An unknown error occurred during editing.');
        } finally {
            setIsEditing(false);
        }
    };

    // --- Hair Style Handlers ---
    const handleHairStyleFileSelect = async (files: FileList | null) => {
        if (!files || files.length === 0) return;
        setHairStyleImage(await fileToUploadedFile(files[0]));
        setHairStyleResultUrl(null);
        setHairStyleError(null);
    };
    const handleHairRefFileSelect = async (files: FileList | null) => {
        if (!files || files.length === 0) return;
        setHairRefImage(await fileToUploadedFile(files[0]));
    };
    const removeHairStyleImage = () => setHairStyleImage(null);
    const removeHairRefImage = () => setHairRefImage(null);

    const handleHairStyleReset = () => {
        setHairStyleImage(null);
        setHairRefImage(null);
        setHairStyleResultUrl(null);
        setIsChangingHair(false);
        setHairStyleError(null);
        setHairPreset('');
        setHairColor('');
        setHairGeneralPrompt('');
        setHairToggles({
            keepBackground: true, cleanFlyaway: true, boostHairGloss: false,
            whiteBalanceMatch: true, softEdgeBlend: true,
        });
        setHairIntensity(0.4);
    };

    const handleHairStyleChange = async () => {
        // API key is now assumed to be available via process.env.API_KEY
        if (!hairStyleImage) {
            setHairStyleError('Please upload a reference image.');
            return;
        }
        if (!hairRefImage && !hairPreset) {
            setHairStyleError('Please upload a hair reference image or select a preset.');
            return;
        }

        setIsChangingHair(true);
        setHairStyleResultUrl(null);
        setHairStyleError(null);
        try {
            const resultUrl = await changeHairStyle(
                process.env.API_KEY, // Pass process.env.API_KEY
                hairStyleImage, hairRefImage, hairPreset, hairColor,
                hairGeneralPrompt, hairToggles, hairIntensity
            );
            setHairStyleResultUrl(resultUrl);
        } catch (e: any) {
          // Simplified error handling
          setHairStyleError(e.message || 'An unknown error occurred during hair styling.');
        } finally {
            setIsChangingHair(false);
        }
    };


  const isPostProcessingDisabled = isLoading || isPostProcessing || isCropping || isApplyingAngle || isCroppedPortraitActive;

  const renderActiveTab = () => {
    switch(activeTab) {
        case 'studio':
            return <MainDisplay
                imageUrl={imageUrl}
                isLoading={isLoading}
                error={error}
                postProcessedImageUrl={postProcessedImageUrl}
                isPostProcessing={isPostProcessing}
                postProcessingError={postProcessingError}
                isCropping={isCropping}
                croppedPortraitUrl={croppedPortraitUrl} // New prop
                isCroppedPortraitActive={isCroppedPortraitActive} // New prop
                croppedPortraitError={croppedPortraitError} // New prop
                onCropPortrait={handleCropPortrait}
                isApplyingAngle={isApplyingAngle}
                showGoldenBorder={showGoldenBorder} // Pass showGoldenBorder
                onBackToPostProcessed={handleBackToPostProcessed} // New prop
            />;
        case 'analyzer':
            return <AnalysisDisplay
                analysisImage={analysisImage}
                analysisResult={analysisResult}
                isAnalyzing={isAnalyzing}
                analysisError={analysisError}
                onGeneratePrompt={handleGenerateJsonPrompt} // Pass new handler
                generatedJsonPrompt={generatedJsonPrompt} // Pass new state
                isGeneratingPrompt={isGeneratingPrompt} // Pass new state
            />;
        case 'extractor':
            return <ExtractorDisplay
                originalImage={extractorImage}
                resultUrl={extractorResultUrl}
                isExtracting={isExtracting}
                error={extractorError}
            />;
        case 'remover':
            return <RemoverDisplay
                image={removerImage}
                processedImage={removerProcessedImage}
                isLoading={isRemoving}
                loadingMessage={removerLoadingMessage}
                error={removerError}
                objectRemovalMode={removerObjectRemovalMode}
                setMaskImage={setRemoverMaskImage}
            />;
        case 'enhancer':
            return <EnhancerDisplay
                originalImage={enhancerImage}
                resultUrl={enhancerResultUrl}
                isEnhancing={isEnhancing}
                error={enhancerError}
            />;
        case 'editor':
            return <EditorDisplay
                originalImage={editorImage}
                resultUrl={editorResultUrl}
                isEditing={isEditing}
                error={editorError}
            />;
        case 'hair':
            return <HairStyleDisplay
                originalImage={hairStyleImage}
                resultUrl={hairStyleResultUrl}
                isChangingHair={isChangingHair}
                error={hairStyleError}
            />;
        default:
            return null;
    }
  }

  return (
    <div className="flex flex-col md:flex-row w-full md:h-screen font-sans bg-white dark:bg-gray-900 text-black dark:text-white">
      <style>
        {`
          @keyframes progress-indeterminate {
            0% {
              transform: translateX(-100%) scaleX(0);
            }
            50% {
              transform: translateX(0) scaleX(0.5);
            }
            100% {
              transform: translateX(100%) scaleX(0);
            }
          }
          .animate-progress-indeterminate {
            animation: progress-indeterminate 1.5s ease-in-out infinite;
            transform-origin: center;
          }
        `}
      </style>
      <Sidebar
        config={config}
        setConfig={setConfig}
        onGenerate={handleGenerate}
        isLoading={isLoading}
        theme={theme}
        setTheme={setTheme}
        characterImages={characterImages}
        sketchImages={sketchImages}
        contextImage={contextImage}
        handleFileSelect={handleFileSelect}
        addCharacterSlot={addCharacterSlot}
        removeImage={removeImage}
        onReset={handleReset}
        concepts={concepts}
        onApplyPreset={handleApplyPreset}
        isPostProcessingDisabled={isPostProcessingDisabled}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        analysisImage={analysisImage}
        handleAnalysisFileSelect={handleAnalysisFileSelect}
        removeAnalysisImage={removeAnalysisImage}
        onAnalyze={handleAnalyzeImage}
        isAnalyzing={isAnalyzing}
        onAnalysisReset={handleAnalysisReset}
        // FIX: Pass analysisResult to the Sidebar component
        analysisResult={analysisResult}
        onGeneratePrompt={handleGenerateJsonPrompt} // Pass new handler
        generatedJsonPrompt={generatedJsonPrompt} // Pass new state
        isGeneratingPrompt={isGeneratingPrompt} // Pass new state
        // Extractor Props
        extractorImage={extractorImage}
        handleExtractorFileSelect={handleExtractorFileSelect}
        removeExtractorImage={removeExtractorImage}
        onExtract={handleExtract}
        isExtracting={isExtracting}
        onExtractorReset={handleExtractorReset}
        extractorDescription={extractorDescription}
        setExtractorDescription={setExtractorDescription}
        extractorStyle={extractorStyle}
        setExtractorStyle={setExtractorStyle}
        // Remover Props
        removerImage={removerImage}
        handleRemoverFileSelect={handleRemoverFileSelect}
        removeRemoverImage={removeRemoverImage}
        onProcessRemover={handleProcessRemoverImage}
        isRemoving={isRemoving}
        onRemoverReset={handleRemoverReset}
        removerEditMode={removerEditMode}
        setRemoverEditMode={setRemoverEditMode}
        removerObjectRemovalMode={removerObjectRemovalMode}
        setRemoverObjectRemovalMode={setRemoverObjectRemovalMode}
        removerObjectPrompt={removerObjectPrompt}
        setRemoverObjectPrompt={setRemoverObjectPrompt}
        removerLoadingMessage={removerLoadingMessage} // FIX: Pass removerLoadingMessage
        // Enhancer Props
        enhancerImage={enhancerImage}
        handleEnhancerFileSelect={handleEnhancerFileSelect}
        onEnhancerReset={handleEnhancerReset}
        onEnhance={handleEnhance}
        isEnhancing={isEnhancing}
        enhancerTask={enhancerTask}
        setEnhancerTask={setEnhancerTask}
        enhancerQuality={enhancerQuality}
        setEnhancerQuality={setEnhancerQuality}
        enhancerStyle={enhancerStyle}
        setEnhancerStyle={setEnhancerStyle}
        enhancerPrompt={enhancerPrompt}
        onGenerateEnhancerPrompt={handleGenerateEnhancerPrompt}
        // Editor Props
        editorImage={editorImage}
        handleEditorFileSelect={handleEditorFileSelect}
        removeEditorImage={removeEditorImage}
        onEditImage={handleEditImage}
        isEditing={isEditing}
        onEditorReset={handleEditorReset}
        editorPrompt={editorPrompt}
        setEditorPrompt={setEditorPrompt}
        editorAccessoryImages={editorAccessoryImages}
        handleEditorAccessoryFileSelect={handleEditorAccessoryFileSelect}
        removeEditorAccessoryImage={removeEditorAccessoryImage}
        editorAspectRatio={editorAspectRatio}
        setEditorAspectRatio={setEditorAspectRatio}
        // Angle Props
        angles={CAMERA_ANGLES}
        onApplyAngle={handleApplyAngle}
        activePresetName={activePresetName}
        activeAngleName={activeAngleName}
        // Hair Style Props
        hairStyleImage={hairStyleImage}
        handleHairStyleFileSelect={handleHairStyleFileSelect}
        removeHairStyleImage={removeHairStyleImage}
        hairRefImage={hairRefImage}
        handleHairRefFileSelect={handleHairRefFileSelect}
        removeHairRefImage={removeHairRefImage}
        hairPreset={hairPreset}
        setHairPreset={setHairPreset}
        hairColor={hairColor}
        setHairColor={setHairColor}
        hairGeneralPrompt={hairGeneralPrompt}
        setHairGeneralPrompt={setHairGeneralPrompt}
        hairToggles={hairToggles}
        setHairToggles={setHairToggles}
        hairIntensity={hairIntensity}
        setHairIntensity={setHairIntensity}
        onHairStyle={handleHairStyleChange}
        isChangingHair={isChangingHair}
        onHairStyleReset={handleHairStyleReset}
        // Camera & Lens Props
        cameraLenses={CAMERA_LENS_PRESETS}
        selectedCameraLens={null}
        onSelectCameraLens={() => {}}
        // Golden Border Props
        showGoldenBorder={showGoldenBorder}
        setShowGoldenBorder={setShowGoldenBorder}
      />
      <div className="flex-1 flex flex-col h-full"> {/* Changed from overflow-auto to h-full */}
        {/* API Key Management Module REMOVED */}

        {/* Conditional rendering for tabs, only if an API key is set */}
        {renderActiveTab()}

        {activeTab === 'studio' && (
            <div className="flex-shrink-0 p-4 bg-gray-200 dark:bg-gray-900/50 rounded-lg text-center space-y-3 mx-6 mb-6">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">HÃY MỜI TÔI 1 LY CAFFE NẾU BẠN THẤY HỮU ÍCH.</p>
                <p className="text-base font-bold text-blue-600 dark:text-blue-400">MB BANK : 0917939111</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">THAM GIA NHÓM ZALO ĐỂ ĐƯỢNG HỖ TRỢ MIỄN PHÍ:</p>
                <a
                    href="https://zalo.me/g/xxgxqm429"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors shadow-md"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor" className="w-4 h-4 mr-2">
                      <path d="M400 0H176c-26.5 0-48.4 21.4-48.4 47.9c0 0.8 0 1.6 0 2.4V144H134C60.1 144 0 204.1 0 278c0 57.7 34.6 108.4 83.9 130.6c-4.9 13.5-12 34.3-12 34.3c-6.5 19.3 1.4 40.5 17.6 47.4c16.3 7 35.1-2.9 41.6-22.2l6.6-20.1c11.5-1.9 23-4.5 34.4-7.9c13.7 18.2 33 33 55.3 40.3c35.4 11.6 72.8 9.5 106.3-5.5c41.3-18.4 71.9-58.4 71.9-106.1V48c0-26.5-21.4-48-47.9-48H400zM352 352h-96c-8.8 0-16-7.2-16-16s7.2-16 16-16h96c8.8 0 16 7.2 16 16s-7.2 16-16 16zm48-80c0 8.8-7.2 16-16 16h-96c-8.8 0-16-7.2-16-16s7.2-16 16-16h96c8.8 0 16 7.2 16 16zm-16-80c0 8.8-7.2 16-16 16h-96c-8.8 0-16-7.2-16-16s7.2-16 16-16h96c8.8 0 16 7.2 16 16z"/>
                    </svg>
                    THAM GIA NHÓM
                </a>
                <a
                    href="https://www.facebook.com/share/1BP8N5L87d/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg transition-colors shadow-md ml-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className="w-4 h-4 mr-2">
                      <path d="M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 473.3 194.8 506.7V334.3H141.4V256h53.4V201.2c0-53 31.8-82.5 79.9-82.5 23.3 0 46.1 4.2 46.1 4.2v50.8h-25.7c-25.4 0-33.3 15.7-33.3 32V256h57.6l-9.1 78.3h-48.5V506.7C429.3 473.3 512 376 512 256z"/>
                    </svg>
                    THEO DÕI FB
                </a>
            </div>
        )}
      </div>
    </div>
  );
}