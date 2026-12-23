import { useEffect, useState } from 'react';
import { PageShell } from '../components/layout';
import { Link, PhotoWall, Section } from '../components/ui';
import theme from '../config/theme';
import showcase from '../data/showcase';

const LinkList = ({ items }) => (
  <ul className={theme.list}>
    {items.map(({ title, creator, link }) => (
      <li key={title} className="flex flex-wrap items-baseline gap-x-3 py-3 text-sm">
        <Link link={link}>{title}</Link>
        <span className="text-xs text-gray-500">{creator}</span>
      </li>
    ))}
  </ul>
);

const Lightbox = ({ photo, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.place}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex cursor-pointer items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <img src={photo.image} alt={photo.place} className="max-h-full max-w-full rounded-xl object-contain shadow-2xl xl:max-w-6xl" />
    </div>
  );
};

const Showcase = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const { games, books, music, photos } = showcase;

  return (
    <PageShell className="space-y-14">
      <h1 className={theme.pageTitle}>Showcase</h1>

      <Section title="Games" intro={games.intro}>
        <LinkList items={games.items} />
      </Section>

      <Section title="Books" intro={books.intro}>
        <LinkList items={books.items} />
      </Section>

      <Section title="Music" intro={music.intro}>
        <div className="grid gap-4 md:grid-cols-3">
          {music.spotifyIds.map((id) => (
            <iframe
              key={id}
              title={`Spotify track ${id}`}
              src={`https://open.spotify.com/embed/track/${id}?utm_source=generator`}
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="w-full rounded-xl border-0"
            />
          ))}
        </div>
      </Section>

      <Section title="Photos" intro={photos.intro}>
        <PhotoWall photos={photos.items} onSelect={setSelectedPhoto} />
      </Section>

      {selectedPhoto && <Lightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />}
    </PageShell>
  );
};

export default Showcase;
