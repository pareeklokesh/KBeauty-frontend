export default function LoadingSpinner({ size = 'md' }) {
  const sizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3',
  };

  return (
    <div className="flex items-center justify-center py-12">
      <div className={`${sizes[size]} border-rose-200 border-t-rose-500 rounded-full animate-spin`} />
    </div>
  );
}
