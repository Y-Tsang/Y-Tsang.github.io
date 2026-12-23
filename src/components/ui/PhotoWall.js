import { useEffect, useRef, useState } from 'react';

const LAYOUTS = [
  'sm:w-[58%] lg:w-[34%] lg:-translate-x-6 rotate-[-2.5deg]',
  'sm:w-[39%] lg:w-[23%] lg:mt-16 lg:translate-x-2 rotate-[1.5deg]',
  'sm:w-[48%] lg:w-[29%] lg:-mt-3 lg:-translate-x-1 rotate-[-0.75deg]',
  'sm:w-[43%] lg:w-[24%] lg:mt-8 lg:translate-x-6 rotate-[2.25deg]',
  'sm:w-[62%] lg:w-[38%] lg:-mt-8 lg:-translate-x-3 rotate-[-1.5deg]',
  'sm:w-[37%] lg:w-[21%] lg:mt-20 lg:-translate-x-4 rotate-[3deg]',
  'sm:w-[54%] lg:w-[32%] lg:mt-5 lg:translate-x-5 rotate-[0.75deg]',
  'sm:w-[34%] lg:w-[19%] lg:mt-14 lg:-translate-x-8 rotate-[-3deg]',
  'sm:w-[57%] lg:w-[35%] lg:-mt-6 lg:translate-x-3 rotate-[1.75deg]',
  'sm:w-[41%] lg:w-[25%] lg:mt-3 lg:translate-x-8 rotate-[-1.25deg]',
  'sm:w-[45%] lg:w-[27%] lg:mt-12 lg:-translate-x-2 rotate-[2.5deg]',
  'sm:w-[51%] lg:w-[30%] lg:-mt-4 lg:-translate-x-7 rotate-[-2deg]',
  'sm:w-[47%] lg:w-[28%] lg:mt-9 lg:translate-x-1 rotate-[1deg]',
];

const shuffle = (items) => {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
};

const Photo = ({ photo, layout, delay, onSelect }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`aspect-video w-full transition-all duration-[1400ms] ease-out hover:z-20 hover:-translate-y-1 hover:rotate-0 max-sm:rotate-0 ${isVisible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-8 scale-[0.98] opacity-0'} ${layout}`}
    >
      <button
        type="button"
        onClick={() => onSelect(photo)}
        className="group relative h-full w-full overflow-hidden rounded-2xl bg-gray-50 shadow-sm ring-1 ring-gray-900/5 transition duration-300 hover:shadow-xl"
      >
        <img src={photo.image} alt={photo.place} className="h-full w-full object-cover" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-3 w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 translate-y-1 rounded-full bg-gray-950/85 px-3 py-1 text-xs font-medium leading-5 text-white opacity-0 shadow-lg backdrop-blur-sm transition duration-200 group-hover:translate-y-0 group-hover:opacity-100"
        >
          {photo.place}
        </span>
      </button>
    </div>
  );
};

const PhotoWall = ({ photos, onSelect }) => {
  const [items] = useState(() => {
    const layouts = shuffle(LAYOUTS);
    return shuffle(photos).map((photo, index) => ({ photo, layout: layouts[index % layouts.length] }));
  });

  return (
    <div className="relative -mx-2 flex flex-wrap items-start justify-center gap-x-3 gap-y-5 py-4 sm:gap-x-4 lg:gap-y-2 lg:py-8 xl:-mx-32">
      {items.map(({ photo, layout }, index) => (
        <Photo key={photo.image} photo={photo} layout={layout} delay={index * 120} onSelect={onSelect} />
      ))}
    </div>
  );
};

export default PhotoWall;
