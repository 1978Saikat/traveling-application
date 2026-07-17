export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`
        rounded-xl
        bg-sky-600
        px-6
        py-3
        text-white
        font-semibold
        transition
        duration-300
        hover:bg-sky-700
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
