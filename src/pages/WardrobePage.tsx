import React from 'react';
import { motion } from 'motion/react';
import { Filter, Upload, Heart, Camera, ImagePlus, X } from 'lucide-react';
import { WARDROBE_ITEMS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export const WardrobePage = () => {
  const [activeCategory, setActiveCategory] = React.useState('All Items');
  const [showUploadOptions, setShowUploadOptions] = React.useState(false);
  const [showCameraPanel, setShowCameraPanel] = React.useState(false);
  const [cameraConsentRequested, setCameraConsentRequested] = React.useState(false);
  const [cameraError, setCameraError] = React.useState('');
  const [uploadedImages, setUploadedImages] = React.useState<string[]>([]);
  const [selectedGalleryFiles, setSelectedGalleryFiles] = React.useState<File[]>([]);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const streamRef = React.useRef<MediaStream | null>(null);
  const categories = ['All Items', 'Tops', 'Bottoms', 'Ethnic', 'Accessories', 'Outerwear'];

  const filteredItems = activeCategory === 'All Items' 
    ? WARDROBE_ITEMS 
    : WARDROBE_ITEMS.filter(item => item.category === activeCategory);

  const stopCamera = React.useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => {
      stopCamera();
      uploadedImages.forEach((url) => {
        if (url.startsWith('blob:')) URL.revokeObjectURL(url);
      });
    };
  }, [stopCamera, uploadedImages]);

  const openUploadOptions = () => {
    setShowUploadOptions(true);
    setShowCameraPanel(false);
    setCameraConsentRequested(false);
    setCameraError('');
  };

  const requestCameraAccess = async () => {
    setCameraConsentRequested(true);
    setCameraError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setShowCameraPanel(true);
      setShowUploadOptions(false);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setCameraError(`Camera permission denied or unavailable: ${message}`);
    }
  };

  const captureFromCamera = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    canvas.width = video.videoWidth || 400;
    canvas.height = video.videoHeight || 300;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const captured = canvas.toDataURL('image/png');
    setUploadedImages((prev) => [captured, ...prev]);
  };

  const openGalleryPicker = () => {
    setShowUploadOptions(false);
    fileInputRef.current?.click();
  };

  const handleGalleryFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    setSelectedGalleryFiles(files);
    const fileUrls = files.map((file) => URL.createObjectURL(file));
    setUploadedImages((prev) => [...fileUrls, ...prev]);
  };

  const closeAllUploadPanels = () => {
    setShowUploadOptions(false);
    setShowCameraPanel(false);
    setCameraConsentRequested(false);
    stopCamera();
  };

  return (
    <div className="max-w-7xl mx-auto">
      <section className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="font-headline text-4xl md:text-5xl text-on-background mb-2">My Wardrobe</h2>
          <p className="text-on-surface-variant font-body">248 items curated for your lifestyle.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-surface-container-lowest px-6 py-3 rounded-full border border-outline-variant/30 text-sm font-semibold hover:bg-surface-container-high transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button
            onClick={openUploadOptions}
            className="flex items-center gap-2 bg-primary text-on-primary px-8 py-3 rounded-full font-bold shadow-xl shadow-primary/10 transition-transform active:scale-95"
          >
            <Upload className="w-4 h-4" />
            Upload
          </button>
        </div>
      </section>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleGalleryFiles}
      />

      {showUploadOptions && (
        <section className="mb-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-5 md:p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-2xl font-headline font-bold text-on-surface">Add to Wardrobe</h3>
              <p className="text-sm text-on-surface-variant mt-1">Choose how you want to upload your outfit image.</p>
            </div>
            <button onClick={closeAllUploadPanels} className="text-on-surface-variant hover:text-on-surface">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button
              onClick={requestCameraAccess}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary text-white px-5 py-4 font-bold hover:bg-primary/90 transition-colors"
            >
              <Camera className="w-5 h-5" />
              Click / Scan from Camera
            </button>
            <button
              onClick={openGalleryPicker}
              className="flex items-center justify-center gap-2 rounded-xl bg-surface-container-high border border-outline-variant/30 text-on-surface px-5 py-4 font-bold hover:bg-surface-container-highest transition-colors"
            >
              <ImagePlus className="w-5 h-5" />
              Upload from Camera Roll / Gallery
            </button>
          </div>

          {!cameraConsentRequested && (
            <p className="text-xs text-on-surface-variant mt-4">
              Camera and gallery access will only be requested after you select one of the options above.
            </p>
          )}

          {cameraError && <p className="text-sm text-red-600 mt-3">{cameraError}</p>}
        </section>
      )}

      {showCameraPanel && (
        <section className="mb-8 rounded-2xl bg-[#111111] text-white border border-white/10 p-5 md:p-6 shadow-xl">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-2xl font-headline font-bold">Scan Outfit with Camera</h3>
              <p className="text-sm text-white/70 mt-1">Permission granted. Frame your outfit and capture.</p>
            </div>
            <button onClick={closeAllUploadPanels} className="text-white/70 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
          <video ref={videoRef} autoPlay playsInline className="w-full max-w-2xl rounded-xl border-2 border-white/20 bg-black mx-auto" />
          <div className="mt-4 flex justify-center">
            <button
              onClick={captureFromCamera}
              className="rounded-lg bg-[#ff4d6d] px-6 py-2.5 text-white font-bold hover:bg-[#ff335b] transition-colors"
            >
              Capture and Upload
            </button>
          </div>
          <canvas ref={canvasRef} className="hidden" />
        </section>
      )}

      {uploadedImages.length > 0 && (
        <section className="mb-10">
          <div className="flex items-end justify-between mb-4">
            <div>
              <h3 className="text-2xl font-headline font-bold text-on-surface">Recently Added</h3>
              <p className="text-sm text-on-surface-variant">
                {selectedGalleryFiles.length > 0
                  ? `${selectedGalleryFiles.length} file(s) selected from gallery.`
                  : 'Captured image ready for your wardrobe.'}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {uploadedImages.map((url, index) => (
              <div key={`${url}-${index}`} className="rounded-xl overflow-hidden border border-outline-variant/30 bg-surface-container-lowest">
                <img src={url} alt={`Uploaded wardrobe ${index + 1}`} className="w-full h-48 object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mb-8 flex overflow-x-auto gap-3 pb-4 no-scrollbar">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-6 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-colors",
              activeCategory === cat ? "bg-primary text-white" : "bg-secondary-container text-on-secondary-container hover:bg-primary-fixed"
            )}
          >
            {cat}
          </button>
        ))}
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Large Feature Item */}
        <div className="col-span-2 row-span-2 group">
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 h-full flex flex-col">
            <div className="relative flex-1 overflow-hidden">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                src={WARDROBE_ITEMS[0].image} 
                alt={WARDROBE_ITEMS[0].name} 
              />
              <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md rounded-full p-2">
                <Heart className="text-tertiary w-5 h-5 fill-tertiary" />
              </div>
            </div>
            <div className="p-6 bg-surface-container-low">
              <span className="font-label uppercase tracking-widest text-[10px] text-primary mb-1 block">{WARDROBE_ITEMS[0].category} Wear</span>
              <h3 className="font-headline text-xl mb-1">{WARDROBE_ITEMS[0].name}</h3>
              <p className="text-on-surface-variant text-sm font-body line-clamp-2">{WARDROBE_ITEMS[0].description}</p>
            </div>
          </div>
        </div>

        {filteredItems.slice(1).map((item, idx) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="group"
          >
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="aspect-[3/4] relative overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={item.image} alt={item.name} />
              </div>
              <div className="p-4">
                <span className="font-label uppercase tracking-widest text-[10px] text-outline mb-1 block">{item.category}</span>
                <h3 className="font-headline text-md">{item.name}</h3>
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
};
