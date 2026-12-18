export default function SearchButton() {
  return (
    <button
      type="submit"
      className="
        flex min-h-[22px]
        items-center justify-center
        bg-sky-600 px-4 py-4
        text-lg font-semibold text-white
        transition-all duration-300 hover:bg-sky-700
        rounded-none rounded-br-2xl
        md:min-h-full
        xl:rounded-r-2xl
      "
    >
      Search
    </button>
  );
}
