import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Camera, Shirt, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LandingPage = () => {
  const [showDigitiseCamera, setShowDigitiseCamera] = useState(false);
  const [useFrontCamera, setUseFrontCamera] = useState(true);
  const [capturedPhoto, setCapturedPhoto] = useState<string>('');
  const [detectedTags, setDetectedTags] = useState<string[]>([]);
  const [suggestion, setSuggestion] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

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
      alert(`Camera error: ${message}`);
    }
  };

  const switchCamera = async () => {
    const nextUseFront = !useFrontCamera;
    setUseFrontCamera(nextUseFront);
    await startCamera(nextUseFront);
  };

  const capture = async () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = canvas.toDataURL('image/png');
    setCapturedPhoto(imageData);
    setAnalyzeError('');
    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imageData }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to analyze image');
      }

      const data = await response.json();
      setDetectedTags(Array.isArray(data.tags) ? data.tags.slice(0, 5) : []);
      setSuggestion(typeof data.suggestion === 'string' ? data.suggestion : '');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong';
      setAnalyzeError(message);
      setDetectedTags([]);
      setSuggestion('');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative px-6 md:px-12 lg:px-24 py-16 pt-32 overflow-hidden">
        <div className="absolute inset-0 jali-bg pointer-events-none"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="font-label uppercase tracking-widest text-xs text-primary font-bold">The Digital Atelier</span>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight text-on-surface">
                Style what you <br/>
                <span className="italic text-primary">already own.</span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-md leading-relaxed">
                Unlock the hidden potential of your wardrobe. MuseFit uses heritage-aware AI to curate stunning outfits from your existing collection.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/signup" className="silk-gradient text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform text-center">
                Get Started
              </Link>
              <Link to="/dashboard" className="bg-surface-container-high text-primary px-8 py-4 rounded-full font-bold hover:bg-surface-container-highest transition-colors text-center">
                Try Now
              </Link>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl"></div>
            <div className="relative rounded-t-[10rem] rounded-b-xl overflow-hidden shadow-2xl border-[12px] border-surface-container-lowest">
              <img 
                alt="Modern Indian Fashion" 
                className="w-full h-[500px] object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAu_CG3lzer8h7tMZKMTP3ObNqL1z8MRQaq4Puj_iBG3h1CZ03ly8rMCMK4RkMl6w9ModpktrQUHZz25YMdwXBnZ5A2f8PNFAWhP0zYVwyVXYQsxRlL7sgL6BVjbmp9WLYa4kZiVV4RqWdUVxhpDuIIgenGB_EsSjbUSniAUSgr0PcfcCjvoUfFdwhXfuo1WW4A8GMf908bWLAtezccGnjSW2JcMKa644Bt5_lgs0DYZsBpksrQ_Fvs6at6VGxk6g8fFxMkS87i-dq5"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-6 rounded-xl shadow-xl flex items-center gap-4 max-w-xs">
              <div className="p-3 bg-secondary-container rounded-full">
                <Sparkles className="text-primary w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-on-surface">AI Muse Suggested</p>
                <p className="text-xs text-on-surface-variant">Handloom Saree with Blazer</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="px-6 md:px-12 lg:px-24 py-24 bg-surface-container-low">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-on-surface">Crafting Your Style</h2>
          <div className="w-24 h-1 bg-primary-container mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Camera, title: '1. Digitise', desc: 'Snap quick photos of your clothes. Our AI handles the background removal and tagging.' },
            { icon: Sparkles, title: '2. Analyze', desc: 'MuseFit understands fabrics, colors, and heritage patterns to know what works together.' },
            { icon: Shirt, title: '3. Create', desc: 'Receive personalized daily lookbooks and experiment with infinite combinations.' }
          ].map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="w-20 h-20 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm">
                <step.icon className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="text-on-surface-variant">{step.desc}</p>
              {idx === 0 && (
                <div className="mt-3 w-full max-w-sm space-y-3">
                  {!showDigitiseCamera ? (
                    <button
                      type="button"
                      onClick={() => {
                        setShowDigitiseCamera(true);
                        setCapturedPhoto('');
                        setDetectedTags([]);
                        setSuggestion('');
                        setAnalyzeError('');
                      }}
                      className="bg-primary text-white px-4 py-1.5 rounded-full text-sm font-bold hover:bg-primary/90 transition-colors"
                    >
                      Digitise now
                    </button>
                  ) : (
                    <div className="space-y-3 rounded-2xl bg-[#111111] text-white p-4 border border-white/10 shadow-xl">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-bold">MuseFit - Scan Your Outfit</h4>
                        <button
                          type="button"
                          onClick={() => {
                            setShowDigitiseCamera(false);
                            stopCamera();
                          }}
                          className="text-xs font-bold text-[#ff8fa3] hover:underline"
                        >
                          Hide
                        </button>
                      </div>
                      <video
                        ref={videoRef}
                        width={400}
                        autoPlay
                        playsInline
                        className="mx-auto w-full rounded-xl border-2 border-white/20 bg-black"
                      />
                      <div className="flex flex-wrap gap-2 justify-center">
                        <button
                          type="button"
                          onClick={startCamera}
                          className="bg-[#ff4d6d] text-white px-4 py-2 rounded-lg font-bold hover:bg-[#ff335b] transition-colors"
                        >
                          Start Camera
                        </button>
                        <button
                          id="switchBtn"
                          type="button"
                          onClick={switchCamera}
                          className="bg-[#ff4d6d] text-white px-4 py-2 rounded-lg font-bold hover:bg-[#ff335b] transition-colors"
                        >
                          {useFrontCamera ? 'Use Back Camera' : 'Use Front Camera'}
                        </button>
                        <button
                          type="button"
                          onClick={capture}
                          className="bg-[#ff4d6d] text-white px-4 py-2 rounded-lg font-bold hover:bg-[#ff335b] transition-colors"
                        >
                          Capture Image
                        </button>
                      </div>
                      <canvas ref={canvasRef} width={400} height={300} className="hidden" />
                      {capturedPhoto && (
                        <img
                          src={capturedPhoto}
                          alt="Captured outfit"
                          width={300}
                          className="mx-auto rounded-xl border-2 border-white/20"
                        />
                      )}
                      {(isAnalyzing || analyzeError || detectedTags.length > 0 || suggestion) && (
                        <div className="mt-3 rounded-xl bg-black/40 border border-white/15 p-4 text-left space-y-3">
                          <h5 className="text-base font-extrabold tracking-wide">AI Outfit Detection</h5>

                          {isAnalyzing && <p className="text-sm text-white/80">Analyzing image...</p>}
                          {analyzeError && <p className="text-sm text-red-300">{analyzeError}</p>}

                          {detectedTags.length > 0 && (
                            <div>
                              <p className="text-sm font-bold mb-2">Top 5 Detected Tags</p>
                              <div className="flex flex-wrap gap-2">
                                {detectedTags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="text-xs bg-white/10 border border-white/20 rounded-full px-3 py-1 font-semibold"
                                  >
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
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 md:px-12 lg:px-24 py-24 bg-surface-dim relative">
        <div className="absolute inset-0 jali-bg opacity-10"></div>
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-12">
          <Quote className="text-primary w-16 h-16 mx-auto opacity-30" />
          <p className="text-3xl font-headline italic text-on-surface leading-snug">
            "MuseFit transformed my relationship with my closet. I've rediscovered heirlooms I hadn't worn in years by pairing them with modern essentials. It's like having a high-end stylist in my pocket."
          </p>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary-container mb-4">
              <img 
                alt="Ananya" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtbV6-aF6a1akg-m9X7jF00rXC_PO5Pecx4iKBNRB9Jp9XZqCZ5HyS5uyMat-Mk2U-HMz2iCiOA7IGGoFfNMucPFLysmt6tjHNuljyM2gvwBFHpkrwVPLyWas5NKv-J6wVRUqme5JiUnqpXJXw6hDpG-aL6iD56VRwG8rfU-O574UhnSu22-Dh5sk37Ozkg6e7BfdnDqODQtw0F3O6cp4NVIOQWhgC0KcM3j64oQbewaj28o6McJ2xPvgi_-6QuFZnMnNltEqIdaWa"
              />
            </div>
            <h4 className="font-bold text-lg">Ananya Sharma</h4>
            <p className="text-primary text-sm uppercase tracking-widest font-label font-bold">Creative Director</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 lg:px-24 py-24 text-center">
        <div className="bg-surface-container-lowest p-12 md:p-20 rounded-[2rem] shadow-2xl shadow-primary/5 space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 silk-gradient"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-on-surface">Ready to meet your Muse?</h2>
          <p className="text-lg text-on-surface-variant max-w-xl mx-auto">Join 50,000+ style enthusiasts digitizing the future of Indian heritage fashion.</p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link to="/signup" className="silk-gradient text-white px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform text-center">Start Free Trial</Link>
            <Link to="/dashboard" className="bg-surface-container text-on-surface px-12 py-5 rounded-full font-bold text-lg hover:bg-surface-container-high transition-colors text-center">Learn More</Link>
          </div>
        </div>
      </section>

      <footer className="bg-on-surface text-surface py-16 px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <span className="font-headline italic font-bold text-primary-container text-3xl">MuseFit</span>
            <p className="text-surface-variant opacity-70 leading-relaxed">Modernizing Indian fashion through heritage-aware artificial intelligence and sustainable wardrobe management.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-primary-fixed">Platform</h4>
            <ul className="space-y-4 text-surface-variant opacity-80">
              <li><Link to="#" className="hover:text-primary-container transition-colors">How it Works</Link></li>
              <li><Link to="#" className="hover:text-primary-container transition-colors">AI Muse</Link></li>
              <li><Link to="#" className="hover:text-primary-container transition-colors">Digital Closet</Link></li>
              <li><Link to="#" className="hover:text-primary-container transition-colors">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-primary-fixed">Company</h4>
            <ul className="space-y-4 text-surface-variant opacity-80">
              <li><Link to="#" className="hover:text-primary-container transition-colors">Our Heritage</Link></li>
              <li><Link to="#" className="hover:text-primary-container transition-colors">Sustainability</Link></li>
              <li><Link to="#" className="hover:text-primary-container transition-colors">Careers</Link></li>
              <li><Link to="#" className="hover:text-primary-container transition-colors">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-primary-fixed">Connect</h4>
            <p className="text-xs text-surface-variant opacity-50">© 2024 MuseFit. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
