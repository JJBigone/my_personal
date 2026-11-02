import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Download
} from 'lucide-react';

export interface ImageLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  title?: string;
  category?: string;
  images?: string[];
  currentIndex?: number;
  onNavigate?: (index: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  onClose,
  imageUrl,
  title,
  category,
  images,
  currentIndex = 0,
  onNavigate,
}) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  const activeSrc = (images && images.length > 0 && images[currentIndex]) ? images[currentIndex] : imageUrl;
  const hasMultiple = Boolean(images && images.length > 1);

  // Reset zoom on image change or open
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, [activeSrc, isOpen]);

  // Handle ESC and Arrow keys
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasMultiple && onNavigate) {
        onNavigate((currentIndex - 1 + (images?.length || 1)) % (images?.length || 1));
      } else if (e.key === 'ArrowRight' && hasMultiple && onNavigate) {
        onNavigate((currentIndex + 1) % (images?.length || 1));
      } else if (e.key === '+' || e.key === '=') {
        setScale((s) => Math.min(s + 0.3, 3.5));
      } else if (e.key === '-') {
        setScale((s) => Math.max(s - 0.3, 0.6));
      } else if (e.key === '0') {
        setScale(1);
        setPosition({ x: 0, y: 0 });
      }
    };

    // Prevent background scrolling
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, hasMultiple, currentIndex, images, onNavigate]);

  const handleZoomIn = () => setScale((s) => Math.min(s + 0.35, 3.5));
  const handleZoomOut = () => setScale((s) => Math.max(s - 0.35, 0.6));
  const handleResetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale > 1) {
      setIsDragging(true);
      dragStartRef.current = { x: e.clientX - position.x, y: e.clientY - position.y };
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - dragStartRef.current.x,
        y: e.clientY - dragStartRef.current.y,
      });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between bg-black/92 backdrop-blur-xl select-none"
          onClick={onClose}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {/* Top Bar */}
          <div 
            className="w-full flex items-center justify-between px-4 sm:px-8 py-3 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-20 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col max-w-lg truncate">
              {category && (
                <span className="text-[11px] font-semibold tracking-wider text-[#A0A37A] uppercase truncate">
                  {category}
                </span>
              )}
              {title && (
                <span className="text-sm sm:text-base font-bold text-white truncate">
                  {title} {hasMultiple && `(${currentIndex + 1}/${images?.length})`}
                </span>
              )}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleZoomOut}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
                title="ย่อขนาด (-)"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleResetZoom}
                className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-all cursor-pointer flex items-center gap-1"
                title="ขนาดปกติ 100% (0)"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{Math.round(scale * 100)}%</span>
              </button>
              <button
                type="button"
                onClick={handleZoomIn}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
                title="ขยายขนาด (+)"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <a
                href={activeSrc}
                download
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer ml-1"
                title="ดาวน์โหลดรูปภาพ"
              >
                <Download className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-[#D04423] hover:bg-[#B33517] text-white transition-all cursor-pointer ml-2 shadow-lg hover:scale-105 active:scale-95"
                title="ปิด (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Image Container */}
          <div 
            className="flex-1 w-full h-full flex items-center justify-center p-4 relative overflow-hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {/* Prev Button if multi */}
            {hasMultiple && onNavigate && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((currentIndex - 1 + (images?.length || 1)) % (images?.length || 1));
                }}
                className="absolute left-4 z-30 p-3 sm:p-4 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 backdrop-blur-md transition-all hover:scale-110 active:scale-95 cursor-pointer"
                title="ก่อนหน้า (Arrow Left)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Image */}
            <motion.div
              style={{
                scale,
                x: position.x,
                y: position.y,
                cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in',
              }}
              onMouseDown={handleMouseDown}
              onClick={(e) => {
                e.stopPropagation();
                if (scale === 1) {
                  setScale(1.75);
                } else if (!isDragging) {
                  setScale(1);
                  setPosition({ x: 0, y: 0 });
                }
              }}
              className="max-h-[85vh] max-w-[92vw] flex items-center justify-center"
            >
              <img
                src={activeSrc}
                alt={title || 'Full screen preview'}
                className="max-h-[85vh] max-w-[92vw] object-contain rounded-xl drop-shadow-2xl pointer-events-none"
                draggable={false}
              />
            </motion.div>

            {/* Next Button if multi */}
            {hasMultiple && onNavigate && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((currentIndex + 1) % (images?.length || 1));
                }}
                className="absolute right-4 z-30 p-3 sm:p-4 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 backdrop-blur-md transition-all hover:scale-110 active:scale-95 cursor-pointer"
                title="ถัดไป (Arrow Right)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Bottom Hint */}
          <div 
            className="w-full py-2.5 px-4 text-center text-xs text-white/70 bg-gradient-to-t from-black/80 to-transparent z-20 flex items-center justify-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <span>💡 คลิกที่รูปภาพเพื่อซูมเข้า/ออก | สามารถลากรูปเพื่อเลื่อนได้ | กด Esc เพื่อปิด</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
