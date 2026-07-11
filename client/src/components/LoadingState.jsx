const LoadingState = () => {
  return (
    <div className="loading-section">
      <div className="spinner" />
      <p className="loading-text">Generating your image…</p>
      <p className="loading-sub">This usually takes 10–20 seconds</p>
    </div>
  );
};

export default LoadingState;
