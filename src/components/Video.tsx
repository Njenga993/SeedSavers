import { useState } from 'react';

// Shows a still picture first. YouTube itself (about 1 MB) only loads on click.
const Video = ({ id, title }: { id: string; title: string }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="sn-video">
      <div>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" onError={(e) => (e.currentTarget.hidden = true)} />
            <span>Play video</span>
          </button>
        )}
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
};

export default Video;
