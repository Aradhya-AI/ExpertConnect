const LoadingState = ({ label = "Loading..." }) => {
  return (
    <div className="flex min-h-52 items-center justify-center rounded-md border border-slate-200 bg-white p-8 shadow-soft">
      <div className="flex items-center gap-3 text-slate-600">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
        {label}
      </div>
    </div>
  );
};

export default LoadingState;
