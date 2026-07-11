const PromptInput = ({ prompt, onChange, onGenerate, isLoading }) => {
  const MAX_CHARS = 1000;
  const remaining = MAX_CHARS - prompt.length;

  const handleKeyDown = (e) => {
    // Allow Ctrl+Enter or Cmd+Enter to trigger generation
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      onGenerate();
    }
  };

  return (
    <div className="prompt-section">
      <div className="prompt-card">
        <p className="prompt-label">Your Prompt</p>

        <textarea
          className="prompt-textarea"
          value={prompt}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe the image you want to create..."
          maxLength={MAX_CHARS}
          disabled={isLoading}
          rows={3}
        />

        <div className="prompt-footer">
          <span className="char-count">
            {remaining} characters remaining · Ctrl+Enter to generate
          </span>

          <button
            className="btn-generate"
            onClick={onGenerate}
            disabled={isLoading || prompt.trim() === ""}
          >
            {isLoading ? (
              <>
                {/* Small inline spinner inside button */}
                <span
                  style={{
                    display: "inline-block",
                    width: 14,
                    height: 14,
                    border: "2px solid rgba(255,255,255,0.35)",
                    borderTopColor: "#fff",
                    borderRadius: "50%",
                    animation: "spin 0.7s linear infinite",
                  }}
                />
                Generating…
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
                Generate Image
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptInput;
