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
        border-gray-200
        bg-white
        shadow-2xl
      "
    >
      <div
        className="
          grid
          lg:grid-cols-[2fr_1.5fr_1.2fr_1.2fr_auto]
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
