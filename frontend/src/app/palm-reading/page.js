"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { Compass, Sparkles, Camera, Upload, RefreshCw, RotateCw, Star, Heart, User, Activity } from "lucide-react";

export default function PalmReadingPage() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [rotation, setRotation] = useState(0); // 0, 90, 180, 270 degrees
  const [fileName, setFileName] = useState("");
  const [scanStatus, setScanStatus] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const overlayCanvasRef = useRef(null);

  // Animate glowing landmark points on the palm during analysis
  useEffect(() => {
    if (!loading || !overlayCanvasRef.current) return;
    
    const canvas = overlayCanvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let progress = 0;

    // Golden sacred geometry points simulating actual palm landmark coordinates
    const landmarks = [
      { x: 120, y: 220, label: "Jupiter Mount", delay: 10 },
      { x: 170, y: 200, label: "Saturn Mount", delay: 30 },
      { x: 230, y: 205, label: "Sun Mount", delay: 50 },
      { x: 280, y: 225, label: "Mercury Mount", delay: 70 },
      { x: 150, y: 310, label: "Venus Mount", delay: 90 },
      { x: 200, y: 280, label: "Plain of Mars", delay: 110 },
      { x: 270, y: 330, label: "Luna Mount", delay: 130 }
    ];

    // Palmistry major line equations for drawing golden vector paths
    const lines = [
      // Life Line
      {
        name: "Life Line",
        points: [{x: 130, y: 260}, {x: 160, y: 290}, {x: 180, y: 330}, {x: 170, y: 370}],
        color: "#10b981"
      },
      // Head Line
      {
        name: "Head Line",
        points: [{x: 130, y: 260}, {x: 190, y: 280}, {x: 240, y: 300}, {x: 280, y: 320}],
        color: "#3b82f6"
      },
      // Heart Line
      {
        name: "Heart Line",
        points: [{x: 125, y: 250}, {x: 180, y: 240}, {x: 230, y: 245}, {x: 285, y: 260}],
        color: "#f43f5e"
      },
      // Fate Line
      {
        name: "Fate Line",
        points: [{x: 200, y: 390}, {x: 205, y: 330}, {x: 200, y: 270}, {x: 180, y: 220}],
        color: "#f59e0b"
      }
    ];

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      progress += 0.8;

      // 1. Draw glowing palm contour grid
      ctx.strokeStyle = "rgba(212, 175, 55, 0.15)";
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 40) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }

      // 2. Draw animated vector lines representing palm lines
      lines.forEach((line) => {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
        ctx.lineWidth = 2.5;
        ctx.setLineDash([4, 4]);
        
        ctx.moveTo(line.points[0].x, line.points[0].y);
        for (let k = 1; k < line.points.length; k++) {
          const pt = line.points[k];
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated draw trail
        const limit = Math.min(progress / 15, line.points.length);
        if (limit > 1) {
          ctx.beginPath();
          ctx.strokeStyle = line.color;
          ctx.lineWidth = 3.5;
          ctx.shadowBlur = 10;
          ctx.shadowColor = line.color;
          
          ctx.moveTo(line.points[0].x, line.points[0].y);
          for (let k = 1; k < limit; k++) {
            const pt = line.points[k];
            ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
          ctx.shadowBlur = 0; // reset
        }
      });

      // 3. Draw animated scanning golden circles & landmark nodes
      landmarks.forEach((mark, idx) => {
        if (progress > mark.delay) {
          const pulseSize = 4 + Math.sin(progress / 8) * 3;
          
          // Outer pulse ring
          ctx.beginPath();
          ctx.arc(mark.x, mark.y, pulseSize + 4, 0, 2 * Math.PI);
          ctx.strokeStyle = "rgba(212, 175, 55, 0.6)";
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Inner solid glow node
          ctx.beginPath();
          ctx.arc(mark.x, mark.y, 4, 0, 2 * Math.PI);
          ctx.fillStyle = "#d4af37";
          ctx.shadowBlur = 12;
          ctx.shadowColor = "#d4af37";
          ctx.fill();
          ctx.shadowBlur = 0;

          // Tiny text label
          ctx.font = "italic bold 8px sans-serif";
          ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
          ctx.fillText(mark.label, mark.x + 8, mark.y + 3);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [loading]);

  // 1. Camera Capture Logic
  const startCamera = async () => {
    setResult(null);
    setImage(null);
    setRotation(0);
    setFileName("camera_capture.jpg");
    setScanStatus("");
    setErrorMsg("");
    setCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access failed:", err);
      setErrorMsg("Unable to access camera. Please upload an image instead.");
      setCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      const size = Math.min(video.videoWidth, video.videoHeight);
      canvas.width = 400;
      canvas.height = 400;

      ctx.drawImage(
        video,
        (video.videoWidth - size) / 2,
        (video.videoHeight - size) / 2,
        size,
        size,
        0,
        0,
        400,
        400
      );

      // Stop camera stream
      const stream = video.srcObject;
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }

      const dataUrl = canvas.toDataURL("image/jpeg");
      setImage(dataUrl);
      setRotation(0);
      setCameraActive(false);
    }
  };

  // 2. File Upload Logic
  const handleFileUpload = (e) => {
    setResult(null);
    setRotation(0);
    setScanStatus("");
    setErrorMsg("");
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name.toLowerCase());
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleReset = () => {
    setImage(null);
    setResult(null);
    setRotation(0);
    setFileName("");
    setScanStatus("");
    setErrorMsg("");
    setCameraActive(false);
  };

  // Rotate the preview visually by 90 degrees
  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  // 3. API Submission Logic
  const handleAnalyze = async () => {
    if (!image) return;

    setErrorMsg("");
    setLoading(true);

    // Dynamic, beautiful non-blocking status ticker
    setScanStatus("✦ Launching Computer Vision Palm Scanner...");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setScanStatus("✦ Detecting hand skeleton & plotting major lines...");
    await new Promise((resolve) => setTimeout(resolve, 1200));
    
    setScanStatus("✦ Calibrating Mount elevations (Jupiter, Saturn, Venus)...");
    await new Promise((resolve) => setTimeout(resolve, 1200));
    
    setScanStatus("✦ Decoding Vedic astrology readings dynamically...");

    let imageToSend = image;

    // Perform canvas rotation translation so the backend vision AI receives the upright image
    if (rotation !== 0) {
      try {
        imageToSend = await new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => {
            const tempCanvas = document.createElement("canvas");
            const tempCtx = tempCanvas.getContext("2d");
            
            if (rotation === 90 || rotation === 270) {
              tempCanvas.width = img.height;
              tempCanvas.height = img.width;
            } else {
              tempCanvas.width = img.width;
              tempCanvas.height = img.height;
            }

            tempCtx.translate(tempCanvas.width / 2, tempCanvas.height / 2);
            tempCtx.rotate((rotation * Math.PI) / 180);
            tempCtx.drawImage(img, -img.width / 2, -img.height / 2);

            resolve(tempCanvas.toDataURL("image/jpeg"));
          };
          img.onerror = reject;
          img.src = image;
        });
      } catch (err) {
        console.error("Image rotation failure:", err);
      }
    }

    try {
      const response = await axios.post("http://localhost:5000/api/palm-reading", { 
        image: imageToSend
      });
      setResult(response.data.analysis);
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.error || "Failed to complete Vedic scan. Please ensure your image is clear and try again.";
      setErrorMsg(errMsg);
    } finally {
      setLoading(false);
      setScanStatus("");
    }
  };

  return (
    <div className="bg-[#030712] min-h-screen text-slate-100 font-sans selection:bg-gold selection:text-slate-900 flex flex-col">
      <header className="border-b border-gold/10 px-6 py-4 bg-[#030712]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-8 h-8 border border-gold rounded-full bg-[#050B14] flex items-center justify-center">
              <span className="text-gold text-xs font-serif">✦</span>
            </div>
            <span className="font-serif text-sm font-bold tracking-[0.15em] text-white">JYOTISH MARM</span>
          </Link>
          <Link href="/" className="text-xs uppercase tracking-widest hover:text-gold text-slate-400 transition-colors">
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto px-6 py-16 w-full space-y-12">
        
        {/* Title */}
        <div className="text-center space-y-4">
          <Sparkles className="h-10 w-10 text-gold mx-auto animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            AI Palmistry Scanner
          </h1>
          <p className="text-slate-400 max-w-md mx-auto text-sm md:text-base">
            Reveal the maps of destiny etched upon your hands. Take a photo or upload an image to initiate a comprehensive astrological palm scan.
          </p>
        </div>

        {/* Action Panel: Upload or Camera */}
        {!result && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
            
            {/* Left: Input Selection (Capture or Upload) */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-gold/50"></div>
              
              <h3 className="font-serif text-xl font-bold text-white">Capture / Upload Hand</h3>
              <p className="text-slate-400 text-sm">
                Ensure your palm is well-lit, clearly visible, and positioned flat without finger bends.
              </p>

              {errorMsg && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl">
                  {errorMsg}
                </div>
              )}

              <div className="flex flex-col gap-4">
                <button
                  onClick={startCamera}
                  className="w-full py-4 bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold rounded-xl flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <Camera size={18} />
                  <span>Use Live Camera Capture</span>
                </button>

                <div className="text-center text-xs text-slate-500 font-bold uppercase tracking-widest py-1">or</div>

                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  className="hidden"
                />

                <button
                  onClick={triggerFileInput}
                  className="w-full py-4 border border-slate-700 hover:border-gold text-slate-300 hover:text-white rounded-xl flex items-center justify-center gap-2.5 transition-all bg-slate-950/20 cursor-pointer"
                >
                  <Upload size={18} />
                  <span>Upload Image File</span>
                </button>
              </div>
            </div>

            {/* Right: Camera view or Image Preview */}
            <div className="flex flex-col items-center justify-center aspect-square w-full max-w-[400px] mx-auto bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden relative shadow-inner">
              
              {/* Camera Live stream */}
              {cameraActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  {/* Glowing celestial overlay target */}
                  <div className="absolute w-[280px] h-[280px] border-2 border-dashed border-gold/40 rounded-full flex items-center justify-center pointer-events-none">
                    <div className="absolute w-[240px] h-[240px] border border-gold/20 rounded-full animate-spin-slow"></div>
                    <span className="text-[10px] text-gold/40 tracking-[0.2em] font-serif uppercase">
                      Align Palm Here
                    </span>
                  </div>

                  <div className="absolute bottom-6 flex gap-2">
                    <button
                      onClick={capturePhoto}
                      className="bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold py-2.5 px-6 rounded-full shadow-lg cursor-pointer"
                    >
                      Capture Photo
                    </button>
                    <button
                      onClick={handleReset}
                      className="bg-slate-900/80 border border-slate-700 text-slate-300 py-2.5 px-4 rounded-full flex items-center justify-center cursor-pointer"
                    >
                      <RefreshCw size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Image Preview & Scan triggers */}
              {!cameraActive && image && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black">
                  <img 
                    src={image} 
                    alt="Scan preview" 
                    style={{ transform: `rotate(${rotation}deg)` }}
                    className="w-full h-full object-cover transition-transform duration-300" 
                  />
                  
                  {/* Glowing Landmark Canvas Overlay */}
                  {loading && (
                    <canvas
                      ref={overlayCanvasRef}
                      width={400}
                      height={400}
                      className="absolute inset-0 z-10 w-full h-full pointer-events-none"
                    />
                  )}

                  {/* Laser Scanning Line Animation */}
                  {loading && (
                    <div className="absolute inset-0 bg-slate-950/40 z-20 flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-full max-w-[280px] h-[1px] bg-gold/90 shadow-[0_0_15px_#d4af37] animate-[bounce_3s_infinite]"></div>
                      <div className="bg-slate-950/80 backdrop-blur border border-gold/20 px-4 py-2 rounded-xl mt-32 z-30 shadow-2xl">
                        <p className="text-gold font-serif text-xs font-bold tracking-widest animate-pulse">
                          {scanStatus}
                        </p>
                      </div>
                    </div>
                  )}

                  {!loading && (
                    <div className="absolute bottom-6 flex gap-3 z-10">
                      <button
                        onClick={handleAnalyze}
                        className="bg-gold hover:bg-[#c5a880] text-slate-950 font-serif font-bold py-2.5 px-6 rounded-full shadow-lg flex items-center gap-2 cursor-pointer"
                      >
                        <Sparkles size={16} />
                        <span>Start AI Scan</span>
                      </button>
                      
                      {/* Rotate control */}
                      <button
                        onClick={handleRotate}
                        title="Rotate Image"
                        className="bg-slate-900/80 border border-slate-700 hover:border-gold text-slate-300 py-2.5 px-4 rounded-full flex items-center justify-center cursor-pointer"
                      >
                        <RotateCw size={16} />
                      </button>

                      {/* Reset/Refresh control */}
                      <button
                        onClick={handleReset}
                        title="Reset Image"
                        className="bg-slate-900/80 border border-slate-700 hover:border-gold text-slate-300 py-2.5 px-4 rounded-full flex items-center justify-center cursor-pointer"
                      >
                        <RefreshCw size={16} />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Canvas fallback for cropping */}
              <canvas ref={canvasRef} className="hidden" />

              {/* Empty state */}
              {!cameraActive && !image && (
                <div className="text-center p-8 space-y-3 opacity-30 select-none">
                  <Camera size={48} className="mx-auto" />
                  <p className="font-serif text-sm">Waiting for hand feed...</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* Results Panel */}
        {result && (
          <div className="space-y-12 animate-in fade-in duration-700 max-w-4xl mx-auto">
            
            {/* Laser scanning finished banner */}
            <div className="bg-gold/5 border border-gold/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-gold w-6 h-6 animate-pulse" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">
                    AI Palm Scan Completed
                  </h3>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mt-0.5">
                    Hasta Samudrika Shastra lines decrypted
                  </p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="px-5 py-2 border border-slate-700 hover:border-gold rounded-lg text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                Scan Another Hand
              </button>
            </div>

            {/* Visual breakdown: Major lines cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Life Line */}
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <Activity size={18} />
                    </div>
                    <h4 className="font-serif text-lg font-bold text-white">
                      {result.lifeLine.title}
                    </h4>
                  </div>
                  <span className="text-[9px] font-bold uppercase bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/10">
                    {result.lifeLine.strength}
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{result.lifeLine.reading}</p>
              </div>

              {/* Head Line */}
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <User size={18} />
                    </div>
                    <h4 className="font-serif text-lg font-bold text-white">
                      {result.headLine.title}
                    </h4>
                  </div>
                  <span className="text-[9px] font-bold uppercase bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/10">
                    {result.headLine.strength}
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{result.headLine.reading}</p>
              </div>

              {/* Heart Line */}
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                      <Heart size={18} />
                    </div>
                    <h4 className="font-serif text-lg font-bold text-white">
                      {result.heartLine.title}
                    </h4>
                  </div>
                  <span className="text-[9px] font-bold uppercase bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded border border-rose-500/10">
                    {result.heartLine.strength}
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{result.heartLine.reading}</p>
              </div>

              {/* Fate Line */}
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-gold">
                      <Compass size={18} className="animate-spin-slow" />
                    </div>
                    <h4 className="font-serif text-lg font-bold text-white">
                      {result.fateLine.title}
                    </h4>
                  </div>
                  <span className="text-[9px] font-bold uppercase bg-amber-500/10 text-gold px-2 py-0.5 rounded border border-amber-500/10">
                    {result.fateLine.strength}
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{result.fateLine.reading}</p>
              </div>

            </div>

            {/* Planetary Mounts detailed cards */}
            <div className="bg-[#FAF6F0] border border-[#E9DFD0] rounded-3xl p-8 text-[#1A2530] space-y-6 shadow-xl">
              <h4 className="font-serif text-xl font-bold text-[#0D151E] flex items-center gap-2 border-b border-[#E9DFD0] pb-3">
                <Star className="text-gold fill-gold w-5 h-5" /> Active Astrological Mounts
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Jupiter */}
                <div className="space-y-2 border-r border-[#E9DFD0] last:border-0 pr-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-[#0D151E]">{result.mounts.jupiter.name}</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-gold/15 text-gold px-2 py-0.5 rounded">
                      {result.mounts.jupiter.level}
                    </span>
                  </div>
                  <p className="text-[#5C6B73] text-xs leading-relaxed">{result.mounts.jupiter.reading}</p>
                </div>

                {/* Saturn */}
                <div className="space-y-2 border-r border-[#E9DFD0] last:border-0 pr-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-[#0D151E]">{result.mounts.saturn.name}</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-[#5C6B73]/10 text-[#5C6B73] px-2 py-0.5 rounded">
                      {result.mounts.saturn.level}
                    </span>
                  </div>
                  <p className="text-[#5C6B73] text-xs leading-relaxed">{result.mounts.saturn.reading}</p>
                </div>

                {/* Venus */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-[#0D151E]">{result.mounts.venus.name}</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-rose-500/15 text-rose-500 px-2 py-0.5 rounded">
                      {result.mounts.venus.level}
                    </span>
                  </div>
                  <p className="text-[#5C6B73] text-xs leading-relaxed">{result.mounts.venus.reading}</p>
                </div>

              </div>
            </div>

          </div>
        )}

      </main>

      <footer className="border-t border-gold/10 py-8 text-center text-xs text-slate-600 mt-auto">
        <p>© 2026 Jyotish Marm. Crafted for the Modern Soul.</p>
      </footer>
    </div>
  );
}

function ShieldCheck({ className, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
