import DestinationInput from "./DestinationInput";
import DateSelector from "./DateSelector";
import GuestSelector from "./GuestSelector";
import ServiceSelector from "./ServiceSelector";
import SearchButton from "./SearchButton";

export default function SearchBar() {
  return (
    <div
      className="
        overflow-hidden
        rounded-2xl
        border-4
        border-white/90
        bg-white
        shadow-2xl
      "
    >
      {/* Mobile */}
      <div className="grid grid-cols-1 md:hidden">
        <DestinationInput />
        <DateSelector />
        <GuestSelector />
        <ServiceSelector />
        <SearchButton />
      </div>

      {/* Tablet */}
      <div className="hidden md:grid xl:hidden grid-cols-12">
        {/* Row 1 */}
        <div className="col-span-6">
          <DestinationInput />
        </div>

        <div className="col-span-6">
          <DateSelector />
        </div>

        {/* Row 2 */}
        <div className="col-span-4">
          <GuestSelector />
        </div>

        <div className="col-span-4">
          <ServiceSelector />
        </div>

        <div className="col-span-4">
          <SearchButton />
        </div>
      </div>

      {/* Desktop */}
      <div
        className="
          hidden
          xl:grid
          xl:grid-cols-[2fr_1.4fr_1.2fr_1.2fr_auto]
        "
      >
        <DestinationInput />
        <DateSelector />
        <GuestSelector />
        <ServiceSelector />
        <SearchButton />
      </div>
    </div>
  );
}
