// Reusable video embed component for all TradeAlgo articles.
// Pass youtubeId once the video is uploaded to YouTube.
// transcript is included as hidden text for SEO — Google indexes it, users don't see it.

export default function VideoEmbed({ youtubeId = null, title = 'TradeAlgo · Video Guide', transcript = '' }) {
  if (youtubeId) {
    return (
      <div className="video-section">
        <div className="video-wrapper">
          <iframe
            className="video-iframe"
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        {transcript && (
          <div className="video-transcript-hidden" aria-hidden="true">{transcript}</div>
        )}
      </div>
    );
  }

  return (
    <div className="video-section">
      <div className="video-placeholder">
        <div className="video-placeholder-bg" />
        <div className="video-placeholder-content">
          <div className="video-play-btn">
            <svg viewBox="0 0 24 24" fill="white" width="32" height="32">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <p className="video-placeholder-label">{title}</p>
          <p className="video-placeholder-sub">TradeAlgo · Video Guide</p>
        </div>
      </div>
      {transcript && (
        <div className="video-transcript-hidden" aria-hidden="true">{transcript}</div>
      )}
    </div>
  );
}
