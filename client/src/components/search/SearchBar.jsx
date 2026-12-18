import DestinationInput from "./DestinationInput";
import DateSelector from "./DateSelector";
import GuestSelector from "./GuestSelector";
import ServiceSelector from "./ServiceSelector";
import SearchButton from "./SearchButton";

export default function SearchBar({ values, onChange, onSubmit }) {
  const handleGuestChange = (name, value) => {
    onChange({
      ...values,
      [name]: value === "" ? "" : Number(value),
    });
  };

  const handleDateChange = (name, value) => {
    onChange({
      ...values,
      [name]: value,
      ...(name === "checkIn" && values.checkOut && value >= values.checkOut
        ? { checkOut: "" }
        : {}),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  const searchFields = {
    destination: (
      <DestinationInput
        value={values.destination}
        onChange={(value) => onChange({ ...values, destination: value })}
      />
    ),

    dates: (
      <DateSelector
        checkIn={values.checkIn}
        checkOut={values.checkOut}
        onChange={handleDateChange}
      />
    ),

    guests: (
      <GuestSelector
        adults={values.adults}
        children={values.children}
        rooms={values.rooms}
        onChange={handleGuestChange}
      />
    ),

    service: (
      <ServiceSelector
        value={values.service}
        onChange={(value) => onChange({ ...values, service: value })}
      />
    ),
  };

  return (
    <form
      onSubmit={handleSubmit}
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
        {searchFields.destination}
        {searchFields.dates}
        {searchFields.guests}
        {searchFields.service}
        <SearchButton />
      </div>

      {/* Tablet */}
      <div className="hidden md:grid xl:hidden grid-cols-12">
        <div className="col-span-6">{searchFields.destination}</div>

        <div className="col-span-6">{searchFields.dates}</div>

        <div className="col-span-4">{searchFields.guests}</div>

        <div className="col-span-4">{searchFields.service}</div>

        <div className="col-span-4">
          <SearchButton />
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden xl:grid xl:grid-cols-[1.4fr_1.4fr_1.2fr_1.2fr_auto]">
        {searchFields.destination}
        {searchFields.dates}
        {searchFields.guests}
        {searchFields.service}
        <SearchButton />
      </div>
    </form>
  );
}
