import React from 'react';
import { motion } from 'motion/react';
import { Camera, Wand2, TrendingUp, Shirt, Heart, ArrowRight, Sun, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OUTFITS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export const DashboardPage = () => {
  const [showCameraPanel, setShowCameraPanel] = React.useState(false);
  const [useFrontCamera, setUseFrontCamera] = React.useState(true);
  const [capturedPhoto, setCapturedPhoto] = React.useState('');
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [detectedTags, setDetectedTags] = React.useState<string[]>([]);
  const [suggestion, setSuggestion] = React.useState('');
  const [errorMessage, setErrorMessage] = React.useState('');
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const streamRef = React.useRef<MediaStream | null>(null);

  const stopCamera = React.useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const startCamera = async (frontCamera = useFrontCamera) => {
    stopCamera();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: frontCamera ? 'user' : 'environment' },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setErrorMessage(`Camera error: ${message}`);
    }
  };

  const switchCamera = async () => {
    const nextUseFront = !useFrontCamera;
    setUseFrontCamera(nextUseFront);
    await startCamera(nextUseFront);
  };

  const captureImage = async () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = canvas.toDataURL('image/png');
    setCapturedPhoto(imageData);
    setIsAnalyzing(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imageData }),
      });

      if (!response.ok) {
        const failure = await response.json().catch(() => ({}));
        throw new Error(failure.error || 'Failed to analyze image');
      }

      const result = await response.json();
      setDetectedTags(Array.isArray(result.tags) ? result.tags.slice(0, 5) : []);
      setSuggestion(typeof result.suggestion === 'string' ? result.suggestion : '');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setErrorMessage(message);
      setDetectedTags([]);
      setSuggestion('');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const openUploadPanel = () => {
    setShowCameraPanel(true);
    setCapturedPhoto('');
    setDetectedTags([]);
    setSuggestion('');
    setErrorMessage('');
  };

  const closeUploadPanel = () => {
    setShowCameraPanel(false);
    stopCamera();
  };

  return (
    <div className="max-w-7xl mx-auto">
      <header className="mt-8 mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="max-w-2xl">
          <span className="font-label text-xs uppercase tracking-[0.2em] text-primary mb-2 block">The Morning Edit</span>
          <h2 className="font-headline text-5xl md:text-7xl text-on-background leading-tight">Your style, <br/><span className="italic text-primary">ready.</span></h2>
          <p className="font-body text-on-surface-variant mt-4 text-lg max-w-md">The Atelier has curated 4 new looks based on today's weather in Mumbai and your calendar events.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <button
            onClick={openUploadPanel}
            className="flex-1 md:flex-none px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-white rounded-full font-label font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
          >
            <Camera className="w-4 h-4" />
            Upload Wardrobe
          </button>
          <button className="flex-1 md:flex-none px-8 py-4 bg-surface-container-highest text-primary rounded-full font-label font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 border border-outline-variant/20 hover:bg-surface-variant transition-all">
            <Wand2 className="w-4 h-4" />
            Generate Outfit
          </button>
        </div>
      </header>

      {showCameraPanel && (
        <section className="mb-10 rounded-2xl bg-[#111111] text-white border border-white/10 p-5 md:p-6 shadow-2xl">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h3 className="text-2xl font-headline font-bold">MuseFit - Upload Wardrobe</h3>
            <button onClick={closeUploadPanel} className="text-sm font-bold text-[#ff8fa3] hover:underline">Close</button>
          </div>

          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full max-w-2xl rounded-xl border-2 border-white/20 bg-black mx-auto"
          />

          <div className="mt-4 flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => startCamera()}
              className="px-5 py-2 rounded-lg bg-[#ff4d6d] font-bold hover:bg-[#ff335b] transition-colors"
            >
              Start Camera
            </button>
            <button
              onClick={switchCamera}
              className="px-5 py-2 rounded-lg bg-[#ff4d6d] font-bold hover:bg-[#ff335b] transition-colors"
            >
              {useFrontCamera ? 'Use Back Camera' : 'Use Front Camera'}
            </button>
            <button
              onClick={captureImage}
              className="px-5 py-2 rounded-lg bg-[#ff4d6d] font-bold hover:bg-[#ff335b] transition-colors"
            >
              Capture Image
            </button>
          </div>

          <canvas ref={canvasRef} width={400} height={300} className="hidden" />

          {capturedPhoto && (
            <img
              src={capturedPhoto}
              alt="Captured wardrobe item"
              className="mt-5 w-full max-w-sm rounded-xl border-2 border-white/20 mx-auto"
            />
          )}

          {(isAnalyzing || errorMessage || detectedTags.length > 0 || suggestion) && (
            <div className="mt-5 rounded-xl bg-black/40 border border-white/15 p-4 space-y-3">
              <h4 className="text-lg font-bold">AI Outfit Detection</h4>
              {isAnalyzing && <p className="text-sm text-white/80">Analyzing image...</p>}
              {errorMessage && <p className="text-sm text-red-300">{errorMessage}</p>}
              {detectedTags.length > 0 && (
                <div>
                  <p className="text-sm font-bold mb-2">Top 5 Detected Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {detectedTags.map((tag) => (
                      <span key={tag} className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/20 font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {suggestion && (
                <div>
                  <p className="text-sm font-bold mb-1">Styling Suggestion</p>
                  <p className="text-sm text-white/90">{suggestion}</p>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Featured Look Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-lowest p-6 flex flex-col md:flex-row gap-8 shadow-sm hover:shadow-xl transition-all duration-500"
        >
          <div className="w-full md:w-1/2 aspect-[4/5] rounded-xl overflow-hidden relative">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOx2_wXFyk7if3lhGd6TQlXiVlRR33DPduWKtNTwhkYDKJKdUm-PKlao7EWV7lfc20lKWOv8sak4x2XR_gvxmox3jOMxpWNwSWF3t-dysUq2_txcWiWObn0m-gcKt1faSCYu88xaOq6v8sUSzXbnTkpHh6s5LXnLN5Cvv9qNAxXbxHLzUPDXaVkU7eLESTUd30_6APdiBGzUmKMTmRRzMM6OSGqJnZNOYMDWAEnJQeMQE80BNisni8egHwkLyUtjOUR5TAXIhXaXUN"
              alt="Outfit of the day"
            />
            <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase tracking-widest">Outfit of the day</div>
          </div>
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <h3 className="font-headline text-3xl mb-4">Modern Heritage Fusion</h3>
            <p className="text-on-surface-variant mb-6 text-sm leading-relaxed">Combining a classic Chikankari silhouette with tailored chinos for an elevated office-to-evening transition.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                  <Sun className="text-primary w-5 h-5" />
                </div>
                <span className="text-xs font-label uppercase tracking-widest">32°C Sunny • Humidity 65%</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                  <Calendar className="text-tertiary w-5 h-5" />
                </div>
                <span className="text-xs font-label uppercase tracking-widest">3 Events • Gallery Opening</span>
              </div>
            </div>
            <Link to="/outfit/o1" className="mt-8 text-primary font-label font-bold uppercase tracking-widest text-xs flex items-center gap-2 group-hover:gap-4 transition-all">
              Dress This Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="bg-primary text-white rounded-xl p-6 flex-1 flex flex-col justify-between relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="font-headline text-xl mb-2">Wardrobe Health</h4>
              <p className="text-white/80 text-xs font-label uppercase tracking-widest">85% Optimized</p>
            </div>
            <div className="h-2 w-full bg-white/20 rounded-full mt-4 overflow-hidden relative z-10">
              <div className="h-full bg-primary-container w-[85%] rounded-full"></div>
            </div>
            <p className="text-xs text-white/70 mt-4 relative z-10">You have 12 unworn items this season. Consider donating or restyling.</p>
            <Shirt className="absolute -bottom-4 -right-4 text-9xl opacity-10 group-hover:rotate-12 transition-transform w-32 h-32" />
          </div>
          <div className="bg-surface-container-high rounded-xl p-6 flex-1 flex flex-col justify-between border border-outline-variant/10">
            <div className="flex justify-between items-start">
              <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">AI Insights</span>
              <TrendingUp className="text-tertiary w-5 h-5" />
            </div>
            <div>
              <p className="font-headline text-lg italic text-on-surface mb-1">"Terracotta is your season."</p>
              <p className="text-xs text-on-surface-variant">Stylist AI suggests adding a terracotta scarf to your collection.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tailored For You */}
      <section className="mb-20">
        <div className="flex justify-between items-center mb-8">
          <h3 className="font-headline text-2xl">Tailored For You</h3>
          <Link to="/wardrobe" className="text-xs font-label uppercase tracking-widest text-primary font-bold border-b border-primary pb-1">View Collection</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {OUTFITS.map((outfit, idx) => (
            <motion.div 
              key={outfit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={cn("group cursor-pointer", idx % 2 !== 0 && "translate-y-4")}
            >
              <Link to={`/outfit/${outfit.id}`}>
                <div className="aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-surface-container shadow-sm group-hover:shadow-lg transition-all">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={outfit.image} alt={outfit.name} />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-label text-sm font-bold uppercase tracking-tight">{outfit.name}</h4>
                    <p className="text-xs text-on-surface-variant">{outfit.tags.join(' • ')}</p>
                  </div>
                  <Heart className="text-primary w-4 h-4 fill-primary" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
