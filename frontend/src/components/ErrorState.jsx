const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="rounded-md border border-red-200 bg-red-50 p-5 text-red-800">
      <p className="font-semibold">Something needs attention</p>
      <p className="mt-1 text-sm">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="focus-ring mt-4 rounded-md bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
        >
          Try again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
