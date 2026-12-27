import { recommendedVideos } from '../content/recommended-videos'

type BodzioRecommendationsProps = {
  onExternalNavigate: () => void
}

export function BodzioRecommendations({ onExternalNavigate }: BodzioRecommendationsProps) {
  return (
    <section className="bt-recommendations" aria-labelledby="bt-recommended-title">
      <header className="bt-recommendations__heading">
        <h3 id="bt-recommended-title">Recommended for you</h3>
      </header>
      <div className="bt-recommendations__grid">
        {recommendedVideos.map((video) => (
          <a
            key={video.id}
            className="bt-rec-card"
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onExternalNavigate()}
            aria-label={`${video.title} — ${video.channel} (opens YouTube in a new tab)`}
          >
            <div className="bt-rec-card__poster">
              <div className="bt-rec-card__fallback" aria-hidden="true">
                <span className="bt-rec-card__fallback-play">▶</span>
                <span>{video.channel}</span>
              </div>
              <img
                src={video.thumbnail}
                alt=""
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                width={320}
                height={180}
                onError={(event) => {
                  event.currentTarget.hidden = true
                }}
              />
              <span className="bt-rec-card__external" aria-hidden="true">
                ↗
              </span>
            </div>
            <div className="bt-rec-card__meta">
              <span className="bt-rec-card__channel">{video.channel}</span>
              <h4>{video.title}</h4>
              <span className="bt-rec-card__source">Watch on YouTube</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
