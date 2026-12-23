import { useRef, useState } from 'react';
import categories from '../../data/categories';
import LightStreams from './LightStreams';
import { overview, scenes } from './intentScenes';

const captions = [{ id: null, label: 'Intent-Centered Society' }, ...categories];

const layerStyle = (id, { active, previous }) => {
  if (id === active) return 'z-20 opacity-100 transition-opacity duration-[600ms] motion-reduce:transition-none';
  if (id === previous) return 'z-10 opacity-100';
  return 'z-0 opacity-0';
};

const IntentFigure = ({ activeId, onSelect }) => {
  const [layers, setLayers] = useState({ active: activeId });
  const [hoveredId, setHoveredId] = useState(null);
  const regionRefs = useRef({});
  const isOverview = activeId === null;
  const description = categories.find(({ id }) => id === activeId)?.description;

  if (layers.active !== activeId) setLayers({ active: activeId, previous: layers.active });

  const select = (id) => {
    setHoveredId(null);
    onSelect(id === activeId ? null : id);
  };

  const showAll = () => {
    regionRefs.current[activeId].focus({ preventScroll: true });
    select(null);
  };

  return (
    <figure>
      <div className="relative isolate aspect-[2/1] overflow-hidden rounded-xl border border-gray-200 bg-sky-50">
        {[overview, ...scenes].map(({ id, image, alt, streams }) => (
          <div key={id} aria-hidden={id !== activeId} className={`absolute inset-0 ${layerStyle(id, layers)}`}>
            <img src={image} alt={alt} className="h-full w-full object-cover" />
            {(id === layers.active || id === layers.previous) && <LightStreams streams={streams} />}
          </div>
        ))}

        {scenes.map(({ id, spotlight }) => (
          <div
            key={id}
            style={{ maskImage: spotlight, WebkitMaskImage: spotlight }}
            className={`pointer-events-none absolute inset-0 z-30 bg-white/[.55] transition-opacity duration-300 motion-reduce:transition-none ${isOverview && id === hoveredId ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}

        {captions.map(({ id, label, description: text }) => (
          <div
            key={id}
            aria-hidden={id !== activeId}
            className={`pointer-events-none absolute inset-x-0 z-30 px-4 text-center transition-opacity duration-300 motion-reduce:transition-none ${id === null ? 'top-[13%]' : 'top-[6%]'} ${id === activeId ? 'opacity-100 delay-200' : 'opacity-0'}`}
          >
            <p className="indent-[.22em] text-[11px] font-medium uppercase leading-5 tracking-[.22em] text-[#24405e] [text-shadow:0_0_18px_rgba(255,255,255,.9)] sm:indent-[.3em] sm:text-[17px] sm:leading-8 sm:tracking-[.3em]">
              {label}
            </p>
            {text && (
              <p className="mt-1 hidden text-[13.5px] leading-5 text-[#46607a] [text-shadow:0_0_12px_rgba(255,255,255,.9)] sm:block">
                {text}
              </p>
            )}
          </div>
        ))}

        <div role="group" aria-label="Filter projects" className="pointer-events-none absolute inset-0 z-40 grid grid-cols-3 items-end">
          {categories.map(({ id, label }) => (
            <button
              key={id}
              ref={(node) => { regionRefs.current[id] = node; }}
              type="button"
              aria-pressed={id === activeId}
              onClick={() => select(id)}
              onPointerEnter={({ pointerType }) => pointerType !== 'touch' && setHoveredId(id)}
              onPointerLeave={() => setHoveredId(null)}
              onFocus={({ target }) => target.matches(':focus-visible') && setHoveredId(id)}
              onBlur={() => setHoveredId(null)}
              className={`pointer-events-auto flex items-end justify-center pb-[4.5%] text-[10px] leading-tight tracking-[.02em] -outline-offset-4 sm:text-[11px] sm:uppercase sm:tracking-[.14em] ${isOverview ? 'h-full' : 'h-1/5'}`}
            >
              <span className={`relative pb-[5px] transition-colors duration-300 ${isOverview || id === activeId || id === hoveredId ? 'text-[#24405e]' : 'text-[#566c84]'}`}>
                {label}
                <span className={`absolute inset-x-0 bottom-0 h-[1.5px] rounded-full bg-gradient-to-r from-[#5bb8f5] via-[#f59a8b] to-[#f2c14e] transition-transform duration-[400ms] motion-reduce:transition-none ${id === activeId || (isOverview && id === hoveredId) ? 'scale-x-100' : 'scale-x-0'}`} />
              </span>
            </button>
          ))}
        </div>

        {!isOverview && (
          <button
            type="button"
            aria-label="Show all projects"
            onClick={showAll}
            className="group absolute left-0 top-0 z-50 px-4 py-3.5 text-[11px] leading-4 text-[#46607a] -outline-offset-[6px] transition-colors hover:text-[#24405e] sm:p-6 sm:text-[13px]"
          >
            <span aria-hidden="true" className="mr-1.5 inline-block transition-transform group-hover:-translate-x-[3px]">←</span>
            All
          </button>
        )}
      </div>

      <figcaption className={`mt-3 h-14 text-sm leading-7 sm:hidden ${description ? 'text-gray-700' : 'text-gray-500'}`}>
        {description || 'Tap to explore'}
      </figcaption>
    </figure>
  );
};

export default IntentFigure;
