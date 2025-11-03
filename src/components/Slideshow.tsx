import React from 'react';

interface SlideshowProps {
  images?: string[]; // paths relative to public folder, e.g. /images/slide1.jpg
  interval?: number; // ms
  className?: string;
}

const Slideshow: React.FC<SlideshowProps> = ({ images = ['/images/slide1.jpg', '/images/slide2.jpg', '/images/slide3.jpg'], interval = 4000, className = '' }) => {
  const [index, setIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);

  React.useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex(i => (i + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [playing, interval, images.length]);

  const prev = () => setIndex(i => (i - 1 + images.length) % images.length);
  const next = () => setIndex(i => (i + 1) % images.length);

  if (!images || images.length === 0) return null;

  return (
    <div className={`w-full rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 ${className}`}>
      <div className="relative">
        <img src={images[index]} alt={`slide-${index}`} className="w-full h-48 object-cover" />
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
          <button onClick={prev} className="bg-white/80 dark:bg-black/40 p-2 rounded-full shadow hover:scale-105 transition">
            ‹
          </button>
        </div>
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <button onClick={next} className="bg-white/80 dark:bg-black/40 p-2 rounded-full shadow hover:scale-105 transition">
            ›
          </button>
        </div>

        <div className="absolute left-3 bottom-3 flex items-center space-x-2">
          <button onClick={() => setPlaying(p => !p)} className="text-sm px-2 py-1 bg-white/90 dark:bg-black/40 rounded">
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>

        <div className="absolute right-3 bottom-3 flex items-center space-x-2">
          {images.map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} className={`w-2 h-2 rounded-full ${i === index ? 'bg-white dark:bg-white' : 'bg-white/50'}`}></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slideshow;
