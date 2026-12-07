const LoadingIcon = () => (
  <div className="loader-wrapper" role="status">
    <div className="lds-ring" aria-hidden="true">
      <div />
      <div />
      <div />
      <div />
    </div>
    <span className="visually-hidden">Loading the next level…</span>
  </div>
);

export default LoadingIcon;
