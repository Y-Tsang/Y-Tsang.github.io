import { useEffect, useState } from 'react';

const INTERVAL = 4000;

const Thumbnail = ({ images, alt }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, INTERVAL);

    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative aspect-video overflow-hidden rounded-md border border-gray-200 bg-gray-50">
      {images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={index === activeIndex ? alt : ''}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
    </div>
  );
};

export default Thumbnail;
