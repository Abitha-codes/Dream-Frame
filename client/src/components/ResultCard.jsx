/**
 * Displays the generated image with download and "generate another" actions.
 * The download button fetches the image as a blob so the browser saves it
 * rather than opening it in a new tab.
 */
const ResultCard = ({ imageUrl, prompt, onReset }) => {

  const handleDownload = async () => {
    try {
      // Fetch the image and create a local blob URL for download
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `dream-frame-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      // Fallback: open the image URL directly
      window.open(imageUrl, "_blank");
    }
  };

  return (
    <div className="result-section">
      <p className="section-label" style={{ marginBottom: 14 }}>Generated Image</p>
      <div className="result-card">
        <div className="result-image-wrap">
          <img
            src={imageUrl}
            alt={prompt}
            className="result-image"
            loading="lazy"
          />
          <div className="result-prompt-badge" title={prompt}>
            "{prompt}"
          </div>
        </div>

        <div className="result-actions">
          <button className="btn-download" onClick={handleDownload}>
            <svg viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Image
          </button>

          <button className="btn-again" onClick={onReset}>
            <svg viewBox="0 0 24 24">
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            Generate Another
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
