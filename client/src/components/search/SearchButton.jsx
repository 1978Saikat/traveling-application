export default function SearchButton() {
  return (
    <button
      className="
        flex
        min-h-[72px]
        items-center
        justify-center

        bg-sky-600

        px-8
        py-4

        text-lg
        font-semibold
        text-white

        transition-all
        duration-300
        hover:bg-sky-700

        rounded-none
        rounded-br-2xl

        md:min-h-full

        xl:rounded-r-2xl
      "
    >
      Search
    </button>
  );
}
