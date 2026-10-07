import { Link } from "react-router-dom";
import { FaEye, FaEdit, FaPlus, FaTrash, FaTimes } from "react-icons/fa";
import { useMemo, useState } from "react";

import hotels from "@/data/hotels";

/* -------------------------------------------------------------------------- */
/* Helper Functions                                                           */
/* -------------------------------------------------------------------------- */

const getEmptyHotel = () => ({
  name: "",
  slug: "",
  type: "hotel",
  category: "",
  city: "",
  state: "",
  country: "India",
  price: "",
  featured: false,
  thumbnail: "",
});

const getEmptyRoom = () => ({
  id: null,
  name: "",
  guests: 2,
  beds: "",
  size: "",
  price: "",
  originalPrice: "",
  discount: "",
  roomsLeft: "",
  popular: false,
  features: [],
  image: "",
});

const getEmptyFoodPackage = () => ({
  id: null,
  name: "",
  mealType: "",
  description: "",
  price: "",
  includedItems: [],
  available: true,
});

const getEmptyCabService = () => ({
  id: null,
  name: "",
  vehicleType: "",
  transferType: "",
  price: "",
  capacity: "",
  available: true,
});

/* -------------------------------------------------------------------------- */
/* Normalize Hotel Data                                                       */
/* -------------------------------------------------------------------------- */

const normalizeHotel = (hotel) => ({
  ...hotel,
  roomTypes: Array.isArray(hotel.roomTypes) ? hotel.roomTypes : [],
  foodPackages: Array.isArray(hotel.foodPackages) ? hotel.foodPackages : [],
  cabServices: Array.isArray(hotel.cabServices) ? hotel.cabServices : [],
});

const AdminHotels = () => {
  /* ------------------------------------------------------------------------ */
  /* Hotel State                                                               */
  /* ------------------------------------------------------------------------ */

  const [hotelList, setHotelList] = useState(() => hotels.map(normalizeHotel));

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingHotelId, setEditingHotelId] = useState(null);

  const [newHotel, setNewHotel] = useState(getEmptyHotel);

  const [searchTerm, setSearchTerm] = useState("");
  const [featuredFilter, setFeaturedFilter] = useState("all");

  /* ------------------------------------------------------------------------ */
  /* Service State                                                             */
  /* ------------------------------------------------------------------------ */

  const [hotelServices, setHotelServices] = useState({
    rooms: [],
    foodPackages: [],
    cabServices: [],
  });

  const [roomForm, setRoomForm] = useState(getEmptyRoom);
  const [editingRoomId, setEditingRoomId] = useState(null);

  const [foodPackageForm, setFoodPackageForm] = useState(getEmptyFoodPackage);
  const [editingFoodPackageId, setEditingFoodPackageId] = useState(null);

  const [cabServiceForm, setCabServiceForm] = useState(getEmptyCabService);
  const [editingCabServiceId, setEditingCabServiceId] = useState(null);

  /* ------------------------------------------------------------------------ */
  /* Create Hotel                                                              */
  /* ------------------------------------------------------------------------ */

  const handleCreateHotel = () => {
    if (
      !newHotel.name.trim() ||
      !newHotel.slug.trim() ||
      !newHotel.category.trim() ||
      !newHotel.city.trim() ||
      !newHotel.state.trim() ||
      !newHotel.price
    ) {
      return;
    }

    const templateHotel = hotelList[0] || hotels[0];

    const createdHotel = {
      ...templateHotel,

      id: `hotel-${Date.now()}`,
      name: newHotel.name.trim(),
      slug: newHotel.slug.trim(),
      type: newHotel.type,
      category: newHotel.category.trim(),
      featured: newHotel.featured,
      thumbnail: newHotel.thumbnail || templateHotel.thumbnail,

      location: {
        ...templateHotel.location,
        city: newHotel.city.trim(),
        state: newHotel.state.trim(),
        country: newHotel.country.trim(),
      },

      pricing: {
        ...templateHotel.pricing,
        current: Number(newHotel.price),
      },

      rating: {
        ...templateHotel.rating,
        score: 0,
        reviews: 0,
      },

      roomTypes: [],
      foodPackages: [],
      cabServices: [],
    };

    setHotelList((currentHotels) => [...currentHotels, createdHotel]);

    setNewHotel(getEmptyHotel());
    setHotelServices({
      rooms: [],
      foodPackages: [],
      cabServices: [],
    });

    setShowCreateForm(false);
    setEditingHotelId(null);
  };

  /* ------------------------------------------------------------------------ */
  /* Edit Hotel                                                                */
  /* ------------------------------------------------------------------------ */

  const handleEditHotel = (hotel) => {
    setEditingHotelId(hotel.id);

    setNewHotel({
      name: hotel.name || "",
      slug: hotel.slug || "",
      type: hotel.type || "hotel",
      category: hotel.category || "",
      city: hotel.location?.city || "",
      state: hotel.location?.state || "",
      country: hotel.location?.country || "India",
      price: hotel.pricing?.current || "",
      featured: hotel.featured || false,
      thumbnail: hotel.thumbnail || "",
    });

    setHotelServices({
      rooms: Array.isArray(hotel.roomTypes) ? [...hotel.roomTypes] : [],
      foodPackages: Array.isArray(hotel.foodPackages)
        ? [...hotel.foodPackages]
        : [],
      cabServices: Array.isArray(hotel.cabServices)
        ? [...hotel.cabServices]
        : [],
    });

    setRoomForm(getEmptyRoom());
    setFoodPackageForm(getEmptyFoodPackage());
    setCabServiceForm(getEmptyCabService());

    setEditingRoomId(null);
    setEditingFoodPackageId(null);
    setEditingCabServiceId(null);

    setShowCreateForm(true);
  };

  /* ------------------------------------------------------------------------ */
  /* Close Hotel Form                                                          */
  /* ------------------------------------------------------------------------ */

  const closeHotelForm = () => {
    setShowCreateForm(false);
    setEditingHotelId(null);

    setNewHotel(getEmptyHotel());

    setHotelServices({
      rooms: [],
      foodPackages: [],
      cabServices: [],
    });

    setRoomForm(getEmptyRoom());
    setFoodPackageForm(getEmptyFoodPackage());
    setCabServiceForm(getEmptyCabService());

    setEditingRoomId(null);
    setEditingFoodPackageId(null);
    setEditingCabServiceId(null);
  };

  /* ------------------------------------------------------------------------ */
  /* Room Functions                                                            */
  /* ------------------------------------------------------------------------ */

  const handleSaveRoom = () => {
    if (!roomForm.name.trim() || !roomForm.price) {
      return;
    }

    const roomData = {
      ...roomForm,
      id: editingRoomId || `room-${Date.now()}`,
      name: roomForm.name.trim(),
      guests: Number(roomForm.guests) || 2,
      beds: roomForm.beds.trim(),
      size: roomForm.size.trim(),
      price: Number(roomForm.price),
      originalPrice: roomForm.originalPrice
        ? Number(roomForm.originalPrice)
        : Number(roomForm.price),
      discount: roomForm.discount ? Number(roomForm.discount) : 0,
      roomsLeft: roomForm.roomsLeft ? Number(roomForm.roomsLeft) : 0,
      popular: Boolean(roomForm.popular),
      features: Array.isArray(roomForm.features) ? roomForm.features : [],
    };

    if (editingRoomId) {
      setHotelServices((current) => ({
        ...current,
        rooms: current.rooms.map((room) =>
          room.id === editingRoomId ? roomData : room,
        ),
      }));
    } else {
      setHotelServices((current) => ({
        ...current,
        rooms: [...current.rooms, roomData],
      }));
    }

    setRoomForm(getEmptyRoom());
    setEditingRoomId(null);
  };

  const handleEditRoom = (room) => {
    setEditingRoomId(room.id);

    setRoomForm({
      id: room.id || null,
      name: room.name || "",
      guests: room.guests || 2,
      beds: room.beds || "",
      size: room.size || "",
      price: room.price || "",
      originalPrice: room.originalPrice || "",
      discount: room.discount || "",
      roomsLeft: room.roomsLeft || "",
      popular: room.popular || false,
      features: Array.isArray(room.features) ? [...room.features] : [],
      image: room.image || "",
    });
  };

  const handleDeleteRoom = (roomId) => {
    setHotelServices((current) => ({
      ...current,
      rooms: current.rooms.filter((room) => room.id !== roomId),
    }));

    if (editingRoomId === roomId) {
      setEditingRoomId(null);
      setRoomForm(getEmptyRoom());
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Food Package Functions                                                    */
  /* ------------------------------------------------------------------------ */

  const handleSaveFoodPackage = () => {
    if (!foodPackageForm.name.trim() || !foodPackageForm.price) {
      return;
    }

    const packageData = {
      ...foodPackageForm,
      id: editingFoodPackageId || `food-${Date.now()}`,
      name: foodPackageForm.name.trim(),
      mealType: foodPackageForm.mealType.trim(),
      description: foodPackageForm.description.trim(),
      price: Number(foodPackageForm.price),
      includedItems: Array.isArray(foodPackageForm.includedItems)
        ? foodPackageForm.includedItems
        : [],
      available: Boolean(foodPackageForm.available),
    };

    if (editingFoodPackageId) {
      setHotelServices((current) => ({
        ...current,
        foodPackages: current.foodPackages.map((item) =>
          item.id === editingFoodPackageId ? packageData : item,
        ),
      }));
    } else {
      setHotelServices((current) => ({
        ...current,
        foodPackages: [...current.foodPackages, packageData],
      }));
    }

    setFoodPackageForm(getEmptyFoodPackage());
    setEditingFoodPackageId(null);
  };

  const handleEditFoodPackage = (item) => {
    setEditingFoodPackageId(item.id);

    setFoodPackageForm({
      id: item.id || null,
      name: item.name || "",
      mealType: item.mealType || "",
      description: item.description || "",
      price: item.price || "",
      includedItems: Array.isArray(item.includedItems)
        ? [...item.includedItems]
        : [],
      available: item.available !== undefined ? item.available : true,
    });
  };

  const handleDeleteFoodPackage = (itemId) => {
    setHotelServices((current) => ({
      ...current,
      foodPackages: current.foodPackages.filter((item) => item.id !== itemId),
    }));

    if (editingFoodPackageId === itemId) {
      setEditingFoodPackageId(null);
      setFoodPackageForm(getEmptyFoodPackage());
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Cab Service Functions                                                     */
  /* ------------------------------------------------------------------------ */

  const handleSaveCabService = () => {
    if (!cabServiceForm.name.trim() || !cabServiceForm.price) {
      return;
    }

    const cabData = {
      ...cabServiceForm,
      id: editingCabServiceId || `cab-${Date.now()}`,
      name: cabServiceForm.name.trim(),
      vehicleType: cabServiceForm.vehicleType.trim(),
      transferType: cabServiceForm.transferType.trim(),
      price: Number(cabServiceForm.price),
      capacity: Number(cabServiceForm.capacity) || 1,
      available: Boolean(cabServiceForm.available),
    };

    if (editingCabServiceId) {
      setHotelServices((current) => ({
        ...current,
        cabServices: current.cabServices.map((item) =>
          item.id === editingCabServiceId ? cabData : item,
        ),
      }));
    } else {
      setHotelServices((current) => ({
        ...current,
        cabServices: [...current.cabServices, cabData],
      }));
    }

    setCabServiceForm(getEmptyCabService());
    setEditingCabServiceId(null);
  };

  const handleEditCabService = (item) => {
    setEditingCabServiceId(item.id);

    setCabServiceForm({
      id: item.id || null,
      name: item.name || "",
      vehicleType: item.vehicleType || "",
      transferType: item.transferType || "",
      price: item.price || "",
      capacity: item.capacity || "",
      available: item.available !== undefined ? item.available : true,
    });
  };

  const handleDeleteCabService = (itemId) => {
    setHotelServices((current) => ({
      ...current,
      cabServices: current.cabServices.filter((item) => item.id !== itemId),
    }));

    if (editingCabServiceId === itemId) {
      setEditingCabServiceId(null);
      setCabServiceForm(getEmptyCabService());
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Filter Hotels                                                             */
  /* ------------------------------------------------------------------------ */

  const filteredHotels = useMemo(() => {
    return hotelList.filter((hotel) => {
      const search = searchTerm.toLowerCase().trim();

      const hotelName = hotel.name?.toLowerCase() || "";
      const hotelCity = hotel.location?.city?.toLowerCase() || "";

      const matchesSearch =
        hotelName.includes(search) || hotelCity.includes(search);

      const matchesFeatured =
        featuredFilter === "all" ||
        (featuredFilter === "featured" && hotel.featured) ||
        (featuredFilter === "regular" && !hotel.featured);

      return matchesSearch && matchesFeatured;
    });
  }, [hotelList, searchTerm, featuredFilter]);

  /* ------------------------------------------------------------------------ */
  /* Render                                                                    */
  /* ------------------------------------------------------------------------ */

  return (
    <div>
      {/* -------------------------------------------------------------------- */}
      {/* Create / Edit Hotel Form                                             */}
      {/* -------------------------------------------------------------------- */}

      {showCreateForm && (
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {editingHotelId ? "Edit Hotel" : "Add New Hotel"}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {editingHotelId
                  ? "Update hotel information and manage rooms, food packages and cab services."
                  : "Add a new hotel to the platform."}
              </p>
            </div>

            <button
              type="button"
              onClick={closeHotelForm}
              className="text-sm font-medium text-gray-500 transition hover:text-gray-900"
            >
              Cancel
            </button>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* Hotel Information                                                */}
          {/* ---------------------------------------------------------------- */}

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Hotel Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Hotel Name
              </label>

              <input
                type="text"
                value={newHotel.name}
                onChange={(e) =>
                  setNewHotel({
                    ...newHotel,
                    name: e.target.value,
                  })
                }
                placeholder="Enter hotel name"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            {/* Slug */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Slug
              </label>

              <input
                type="text"
                value={newHotel.slug}
                onChange={(e) =>
                  setNewHotel({
                    ...newHotel,
                    slug: e.target.value,
                  })
                }
                placeholder="hotel-name-slug"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            {/* Type */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Type
              </label>

              <select
                value={newHotel.type}
                onChange={(e) =>
                  setNewHotel({
                    ...newHotel,
                    type: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              >
                <option value="hotel">Hotel</option>
                <option value="homestay">Homestay</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>

              <input
                type="text"
                value={newHotel.category}
                onChange={(e) =>
                  setNewHotel({
                    ...newHotel,
                    category: e.target.value,
                  })
                }
                placeholder="e.g. Luxury, Budget, Resort"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            {/* Hotel Image */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Hotel Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (!file) {
                    return;
                  }

                  const imageUrl = URL.createObjectURL(file);

                  setNewHotel({
                    ...newHotel,
                    thumbnail: imageUrl,
                  });
                }}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition file:mr-4 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm file:font-medium hover:file:bg-gray-200 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />

              {newHotel.thumbnail && (
                <div className="mt-3">
                  <p className="mb-2 text-xs font-medium text-gray-500">
                    Image Preview
                  </p>

                  <img
                    src={newHotel.thumbnail}
                    alt="Hotel preview"
                    className="h-40 w-full rounded-lg object-cover sm:w-72"
                  />
                </div>
              )}
            </div>

            {/* City */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                City
              </label>

              <input
                type="text"
                value={newHotel.city}
                onChange={(e) =>
                  setNewHotel({
                    ...newHotel,
                    city: e.target.value,
                  })
                }
                placeholder="Enter city"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            {/* State */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                State
              </label>

              <input
                type="text"
                value={newHotel.state}
                onChange={(e) =>
                  setNewHotel({
                    ...newHotel,
                    state: e.target.value,
                  })
                }
                placeholder="Enter state"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            {/* Country */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Country
              </label>

              <input
                type="text"
                value={newHotel.country}
                onChange={(e) =>
                  setNewHotel({
                    ...newHotel,
                    country: e.target.value,
                  })
                }
                placeholder="Enter country"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            {/* Current Price */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Current Price
              </label>

              <input
                type="number"
                value={newHotel.price}
                onChange={(e) =>
                  setNewHotel({
                    ...newHotel,
                    price: e.target.value,
                  })
                }
                placeholder="Enter price"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            {/* Featured */}
            <div className="md:col-span-2">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={newHotel.featured}
                  onChange={(e) =>
                    setNewHotel({
                      ...newHotel,
                      featured: e.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded border-gray-300"
                />

                <span className="text-sm font-medium text-gray-700">
                  Mark this hotel as featured
                </span>
              </label>
            </div>
          </div>

          {/* ================================================================== */}
          {/* HOTEL SERVICES - ONLY AVAILABLE WHEN EDITING                     */}
          {/* ================================================================== */}

          {editingHotelId ? (
            <div className="mt-8 border-t border-gray-200 pt-7">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Hotel Services
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Manage rooms, food packages and cab services available for
                  this hotel.
                </p>

                <p className="mt-2 text-xs font-medium text-gray-400">
                  Service changes are saved when you click "Update Hotel".
                </p>
              </div>

              {/* ============================================================ */}
              {/* ROOMS                                                         */}
              {/* ============================================================ */}

              <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50/50 p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="text-base font-semibold text-gray-900">
                      Rooms
                    </h4>

                    <p className="mt-1 text-sm text-gray-500">
                      Manage the room types available at this property.
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                    {hotelServices.rooms.length}{" "}
                    {hotelServices.rooms.length === 1 ? "Room" : "Rooms"}
                  </span>
                </div>

                {/* Room Form */}
                <div className="mt-5 rounded-lg border border-gray-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <h5 className="text-sm font-semibold text-gray-900">
                      {editingRoomId ? "Edit Room" : "Add Room"}
                    </h5>

                    {editingRoomId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingRoomId(null);
                          setRoomForm(getEmptyRoom());
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-900"
                      >
                        <FaTimes size={11} />
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* Room Name */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Room Name
                      </label>

                      <input
                        type="text"
                        value={roomForm.name}
                        onChange={(e) =>
                          setRoomForm({
                            ...roomForm,
                            name: e.target.value,
                          })
                        }
                        placeholder="e.g. Deluxe Mountain View Room"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Guests */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Guests
                      </label>

                      <input
                        type="number"
                        min="1"
                        value={roomForm.guests}
                        onChange={(e) =>
                          setRoomForm({
                            ...roomForm,
                            guests: e.target.value,
                          })
                        }
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Beds */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Beds
                      </label>

                      <input
                        type="text"
                        value={roomForm.beds}
                        onChange={(e) =>
                          setRoomForm({
                            ...roomForm,
                            beds: e.target.value,
                          })
                        }
                        placeholder="e.g. 1 King Bed"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Size */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Room Size
                      </label>

                      <input
                        type="text"
                        value={roomForm.size}
                        onChange={(e) =>
                          setRoomForm({
                            ...roomForm,
                            size: e.target.value,
                          })
                        }
                        placeholder="e.g. 320 sq.ft"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Price */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Current Price
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={roomForm.price}
                        onChange={(e) =>
                          setRoomForm({
                            ...roomForm,
                            price: e.target.value,
                          })
                        }
                        placeholder="₹ Price"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Original Price */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Original Price
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={roomForm.originalPrice}
                        onChange={(e) =>
                          setRoomForm({
                            ...roomForm,
                            originalPrice: e.target.value,
                          })
                        }
                        placeholder="₹ Original Price"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Discount */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Discount %
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={roomForm.discount}
                        onChange={(e) =>
                          setRoomForm({
                            ...roomForm,
                            discount: e.target.value,
                          })
                        }
                        placeholder="e.g. 20"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Rooms Left */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Rooms Available
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={roomForm.roomsLeft}
                        onChange={(e) =>
                          setRoomForm({
                            ...roomForm,
                            roomsLeft: e.target.value,
                          })
                        }
                        placeholder="e.g. 4"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Features */}
                    <div className="md:col-span-2">
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Features
                      </label>

                      <input
                        type="text"
                        value={roomForm.features.join(", ")}
                        onChange={(e) =>
                          setRoomForm({
                            ...roomForm,
                            features: e.target.value
                              .split(",")
                              .map((item) => item.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder="Free WiFi, Breakfast Included, Air Conditioning"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />

                      <p className="mt-1 text-xs text-gray-400">
                        Separate features using commas.
                      </p>
                    </div>

                    {/* Popular */}
                    <div className="md:col-span-2">
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={roomForm.popular}
                          onChange={(e) =>
                            setRoomForm({
                              ...roomForm,
                              popular: e.target.checked,
                            })
                          }
                          className="h-4 w-4 rounded border-gray-300"
                        />

                        <span className="text-xs font-medium text-gray-600">
                          Mark this room as popular
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveRoom}
                      className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                    >
                      <FaPlus size={12} />
                      {editingRoomId ? "Update Room" : "Add Room"}
                    </button>
                  </div>
                </div>

                {/* Room List */}
                {hotelServices.rooms.length > 0 ? (
                  <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200 bg-white">
                    <table className="w-full min-w-[760px] text-left">
                      <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Room
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Guests
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Price
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Available
                          </th>

                          <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Actions
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-gray-100">
                        {hotelServices.rooms.map((room) => (
                          <tr key={room.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3">
                              <p className="text-sm font-medium text-gray-900">
                                {room.name}
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                {room.beds || "-"}{" "}
                                {room.size ? `• ${room.size}` : ""}
                              </p>
                            </td>

                            <td className="px-4 py-3 text-sm text-gray-600">
                              {room.guests || "-"}
                            </td>

                            <td className="px-4 py-3 text-sm font-medium text-gray-900">
                              ₹{room.price || "-"}
                            </td>

                            <td className="px-4 py-3 text-sm text-gray-600">
                              {room.roomsLeft ?? "-"}
                            </td>

                            <td className="px-4 py-3">
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleEditRoom(room)}
                                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                                  title="Edit room"
                                >
                                  <FaEdit size={14} />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleDeleteRoom(room.id)}
                                  className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                  title="Delete room"
                                >
                                  <FaTrash size={13} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="mt-4 rounded-lg border border-dashed border-gray-300 bg-white px-4 py-8 text-center">
                    <p className="text-sm font-medium text-gray-700">
                      No rooms added
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Add the first room for this property using the form above.
                    </p>
                  </div>
                )}
              </div>

              {/* ============================================================ */}
              {/* FOOD PACKAGES                                                 */}
              {/* ============================================================ */}

              <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50/50 p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="text-base font-semibold text-gray-900">
                      Food Packages
                    </h4>

                    <p className="mt-1 text-sm text-gray-500">
                      Add meal packages that guests can purchase with their
                      stay.
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                    {hotelServices.foodPackages.length}{" "}
                    {hotelServices.foodPackages.length === 1
                      ? "Package"
                      : "Packages"}
                  </span>
                </div>

                {/* Food Package Form */}
                <div className="mt-5 rounded-lg border border-gray-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <h5 className="text-sm font-semibold text-gray-900">
                      {editingFoodPackageId
                        ? "Edit Food Package"
                        : "Add Food Package"}
                    </h5>

                    {editingFoodPackageId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingFoodPackageId(null);
                          setFoodPackageForm(getEmptyFoodPackage());
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-900"
                      >
                        <FaTimes size={11} />
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* Package Name */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Package Name
                      </label>

                      <input
                        type="text"
                        value={foodPackageForm.name}
                        onChange={(e) =>
                          setFoodPackageForm({
                            ...foodPackageForm,
                            name: e.target.value,
                          })
                        }
                        placeholder="e.g. Breakfast Package"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Meal Type */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Meal Type
                      </label>

                      <select
                        value={foodPackageForm.mealType}
                        onChange={(e) =>
                          setFoodPackageForm({
                            ...foodPackageForm,
                            mealType: e.target.value,
                          })
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      >
                        <option value="">Select meal type</option>
                        <option value="Breakfast">Breakfast</option>
                        <option value="Lunch">Lunch</option>
                        <option value="Dinner">Dinner</option>
                        <option value="Breakfast + Dinner">
                          Breakfast + Dinner
                        </option>
                        <option value="Full Board">Full Board</option>
                      </select>
                    </div>

                    {/* Price */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Price
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={foodPackageForm.price}
                        onChange={(e) =>
                          setFoodPackageForm({
                            ...foodPackageForm,
                            price: e.target.value,
                          })
                        }
                        placeholder="₹ Price"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Description
                      </label>

                      <input
                        type="text"
                        value={foodPackageForm.description}
                        onChange={(e) =>
                          setFoodPackageForm({
                            ...foodPackageForm,
                            description: e.target.value,
                          })
                        }
                        placeholder="Short description"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Included Items */}
                    <div className="md:col-span-2">
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Included Items
                      </label>

                      <input
                        type="text"
                        value={foodPackageForm.includedItems.join(", ")}
                        onChange={(e) =>
                          setFoodPackageForm({
                            ...foodPackageForm,
                            includedItems: e.target.value
                              .split(",")
                              .map((item) => item.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder="Tea, Coffee, Juice, Main Course"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />

                      <p className="mt-1 text-xs text-gray-400">
                        Separate items using commas.
                      </p>
                    </div>

                    {/* Available */}
                    <div className="md:col-span-2">
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={foodPackageForm.available}
                          onChange={(e) =>
                            setFoodPackageForm({
                              ...foodPackageForm,
                              available: e.target.checked,
                            })
                          }
                          className="h-4 w-4 rounded border-gray-300"
                        />

                        <span className="text-xs font-medium text-gray-600">
                          Package is currently available
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveFoodPackage}
                      className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                    >
                      <FaPlus size={12} />
                      {editingFoodPackageId ? "Update Package" : "Add Package"}
                    </button>
                  </div>
                </div>

                {/* Food Package List */}
                {hotelServices.foodPackages.length > 0 ? (
                  <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200 bg-white">
                    <table className="w-full min-w-[700px] text-left">
                      <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Package
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Meal
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Price
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Status
                          </th>

                          <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Actions
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-gray-100">
                        {hotelServices.foodPackages.map((item) => (
                          <tr key={item.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3">
                              <p className="text-sm font-medium text-gray-900">
                                {item.name}
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                {item.description || "-"}
                              </p>
                            </td>

                            <td className="px-4 py-3 text-sm text-gray-600">
                              {item.mealType || "-"}
                            </td>

                            <td className="px-4 py-3 text-sm font-medium text-gray-900">
                              ₹{item.price || "-"}
                            </td>

                            <td className="px-4 py-3">
                              <span
                                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                  item.available
                                    ? "bg-green-50 text-green-700"
                                    : "bg-gray-100 text-gray-500"
                                }`}
                              >
                                {item.available ? "Available" : "Unavailable"}
                              </span>
                            </td>

                            <td className="px-4 py-3">
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleEditFoodPackage(item)}
                                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                                  title="Edit package"
                                >
                                  <FaEdit size={14} />
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteFoodPackage(item.id)
                                  }
                                  className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                  title="Delete package"
                                >
                                  <FaTrash size={13} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="mt-4 rounded-lg border border-dashed border-gray-300 bg-white px-4 py-8 text-center">
                    <p className="text-sm font-medium text-gray-700">
                      No food packages added
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Add meal packages for this property using the form above.
                    </p>
                  </div>
                )}
              </div>

              {/* ============================================================ */}
              {/* CAB SERVICES                                                  */}
              {/* ============================================================ */}

              <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50/50 p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="text-base font-semibold text-gray-900">
                      Cab Services
                    </h4>

                    <p className="mt-1 text-sm text-gray-500">
                      Manage airport transfers and local transportation for this
                      property.
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                    {hotelServices.cabServices.length}{" "}
                    {hotelServices.cabServices.length === 1
                      ? "Service"
                      : "Services"}
                  </span>
                </div>

                {/* Cab Service Form */}
                <div className="mt-5 rounded-lg border border-gray-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <h5 className="text-sm font-semibold text-gray-900">
                      {editingCabServiceId
                        ? "Edit Cab Service"
                        : "Add Cab Service"}
                    </h5>

                    {editingCabServiceId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCabServiceId(null);
                          setCabServiceForm(getEmptyCabService());
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-900"
                      >
                        <FaTimes size={11} />
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* Service Name */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Service Name
                      </label>

                      <input
                        type="text"
                        value={cabServiceForm.name}
                        onChange={(e) =>
                          setCabServiceForm({
                            ...cabServiceForm,
                            name: e.target.value,
                          })
                        }
                        placeholder="e.g. Airport Pickup"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Vehicle Type */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Vehicle Type
                      </label>

                      <select
                        value={cabServiceForm.vehicleType}
                        onChange={(e) =>
                          setCabServiceForm({
                            ...cabServiceForm,
                            vehicleType: e.target.value,
                          })
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      >
                        <option value="">Select vehicle</option>
                        <option value="Sedan">Sedan</option>
                        <option value="SUV">SUV</option>
                        <option value="Tempo Traveller">Tempo Traveller</option>
                        <option value="Luxury Car">Luxury Car</option>
                      </select>
                    </div>

                    {/* Transfer Type */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Transfer Type
                      </label>

                      <select
                        value={cabServiceForm.transferType}
                        onChange={(e) =>
                          setCabServiceForm({
                            ...cabServiceForm,
                            transferType: e.target.value,
                          })
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      >
                        <option value="">Select transfer type</option>
                        <option value="Airport Transfer">
                          Airport Transfer
                        </option>
                        <option value="Railway Station Transfer">
                          Railway Station Transfer
                        </option>
                        <option value="Local Transfer">Local Transfer</option>
                        <option value="Sightseeing">Sightseeing</option>
                      </select>
                    </div>

                    {/* Price */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Price
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={cabServiceForm.price}
                        onChange={(e) =>
                          setCabServiceForm({
                            ...cabServiceForm,
                            price: e.target.value,
                          })
                        }
                        placeholder="₹ Price"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Capacity */}
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">
                        Passenger Capacity
                      </label>

                      <input
                        type="number"
                        min="1"
                        value={cabServiceForm.capacity}
                        onChange={(e) =>
                          setCabServiceForm({
                            ...cabServiceForm,
                            capacity: e.target.value,
                          })
                        }
                        placeholder="e.g. 4"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                    </div>

                    {/* Available */}
                    <div className="flex items-end">
                      <label className="flex items-center gap-3 pb-2">
                        <input
                          type="checkbox"
                          checked={cabServiceForm.available}
                          onChange={(e) =>
                            setCabServiceForm({
                              ...cabServiceForm,
                              available: e.target.checked,
                            })
                          }
                          className="h-4 w-4 rounded border-gray-300"
                        />

                        <span className="text-xs font-medium text-gray-600">
                          Service is currently available
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveCabService}
                      className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                    >
                      <FaPlus size={12} />
                      {editingCabServiceId ? "Update Service" : "Add Service"}
                    </button>
                  </div>
                </div>

                {/* Cab Service List */}
                {hotelServices.cabServices.length > 0 ? (
                  <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200 bg-white">
                    <table className="w-full min-w-[700px] text-left">
                      <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Service
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Vehicle
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Transfer
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Price
                          </th>

                          <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Actions
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-gray-100">
                        {hotelServices.cabServices.map((item) => (
                          <tr key={item.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3">
                              <p className="text-sm font-medium text-gray-900">
                                {item.name}
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                Capacity: {item.capacity || "-"} passengers
                              </p>
                            </td>

                            <td className="px-4 py-3 text-sm text-gray-600">
                              {item.vehicleType || "-"}
                            </td>

                            <td className="px-4 py-3 text-sm text-gray-600">
                              {item.transferType || "-"}
                            </td>

                            <td className="px-4 py-3 text-sm font-medium text-gray-900">
                              ₹{item.price || "-"}
                            </td>

                            <td className="px-4 py-3">
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleEditCabService(item)}
                                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                                  title="Edit cab service"
                                >
                                  <FaEdit size={14} />
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteCabService(item.id)
                                  }
                                  className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                  title="Delete cab service"
                                >
                                  <FaTrash size={13} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="mt-4 rounded-lg border border-dashed border-gray-300 bg-white px-4 py-8 text-center">
                    <p className="text-sm font-medium text-gray-700">
                      No cab services added
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Add transportation services for this property using the
                      form above.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-lg border border-dashed border-gray-300 bg-gray-50 px-5 py-6 text-center">
              <p className="text-sm font-medium text-gray-700">
                Hotel services can be added after creating the hotel.
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Save the hotel first, then edit it to manage Rooms, Food
                Packages and Cab Services.
              </p>
            </div>
          )}

          {/* ---------------------------------------------------------------- */}
          {/* Hotel Form Actions                                                */}
          {/* ---------------------------------------------------------------- */}

          <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={closeHotelForm}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => {
                if (editingHotelId) {
                  const updatedHotel = {
                    ...newHotel,
                    price: Number(newHotel.price),
                  };

                  setHotelList((currentHotels) =>
                    currentHotels.map((hotel) =>
                      hotel.id === editingHotelId
                        ? {
                            ...hotel,

                            name: updatedHotel.name.trim(),
                            slug: updatedHotel.slug.trim(),
                            type: updatedHotel.type,
                            category: updatedHotel.category.trim(),
                            featured: updatedHotel.featured,

                            thumbnail:
                              updatedHotel.thumbnail || hotel.thumbnail,

                            location: {
                              ...hotel.location,
                              city: updatedHotel.city.trim(),
                              state: updatedHotel.state.trim(),
                              country: updatedHotel.country.trim(),
                            },

                            pricing: {
                              ...hotel.pricing,
                              current: updatedHotel.price,
                            },

                            roomTypes: hotelServices.rooms,

                            foodPackages: hotelServices.foodPackages,

                            cabServices: hotelServices.cabServices,
                          }
                        : hotel,
                    ),
                  );

                  closeHotelForm();

                  return;
                }

                handleCreateHotel();
              }}
              className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              {editingHotelId ? "Update Hotel" : "Create Hotel"}
            </button>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* Page Header                                                           */}
      {/* -------------------------------------------------------------------- */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-gray-500">Management</p>

          <h1 className="mt-1 text-2xl font-bold text-gray-900">Hotels</h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage all hotels available on the Traveling platform.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingHotelId(null);
            setNewHotel(getEmptyHotel());

            setHotelServices({
              rooms: [],
              foodPackages: [],
              cabServices: [],
            });

            setRoomForm(getEmptyRoom());
            setFoodPackageForm(getEmptyFoodPackage());
            setCabServiceForm(getEmptyCabService());

            setEditingRoomId(null);
            setEditingFoodPackageId(null);
            setEditingCabServiceId(null);

            setShowCreateForm(true);
          }}
          className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          + Add Hotel
        </button>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* Hotels Summary                                                        */}
      {/* -------------------------------------------------------------------- */}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Total Hotels */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Hotels</p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {hotelList.length}
          </p>
        </div>

        {/* Active Hotels */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Active Hotels</p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {hotelList.length}
          </p>
        </div>

        {/* Featured Hotels */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Featured Hotels</p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {hotelList.filter((hotel) => hotel.featured).length}
          </p>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* Search & Filter                                                      */}
      {/* -------------------------------------------------------------------- */}

      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          {/* Search */}
          <div className="flex-1">
            <label
              htmlFor="hotel-search"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Search Hotels
            </label>

            <input
              id="hotel-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by hotel name or city..."
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
            />
          </div>

          {/* Featured Filter */}
          <div className="w-full md:w-56">
            <label
              htmlFor="featured-filter"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Property Type
            </label>

            <select
              id="featured-filter"
              value={featuredFilter}
              onChange={(e) => setFeaturedFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
            >
              <option value="all">All Hotels</option>
              <option value="featured">Featured Hotels</option>
              <option value="regular">Regular Hotels</option>
            </select>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* Result Count                                                          */}
      {/* -------------------------------------------------------------------- */}

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-medium text-gray-900">
            {filteredHotels.length}
          </span>{" "}
          of{" "}
          <span className="font-medium text-gray-900">{hotelList.length}</span>{" "}
          hotels
        </p>

        {(searchTerm || featuredFilter !== "all") && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setFeaturedFilter("all");
            }}
            className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* Hotels Table                                                          */}
      {/* -------------------------------------------------------------------- */}

      <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-base font-semibold text-gray-900">Hotel List</h2>

          <p className="mt-1 text-sm text-gray-500">
            All hotels currently available on the platform.
          </p>
        </div>

        {filteredHotels.length > 0 ? (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead className="border-b border-gray-200 bg-gray-50">
                  <tr>
                    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Hotel
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Location
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Rating
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Price
                    </th>

                    <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredHotels.map((hotel) => (
                    <tr key={hotel.id} className="transition hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={hotel.thumbnail}
                            alt={hotel.name}
                            className="h-12 w-16 rounded-lg object-cover"
                          />

                          <div>
                            <p className="font-medium text-gray-900">
                              {hotel.name}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              {hotel.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {hotel.location?.city || "-"}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-yellow-50 px-2.5 py-1 text-xs font-medium text-yellow-700">
                          ★ {hotel.rating?.score || "-"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-gray-900">
                        ₹{hotel.pricing?.current || "-"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <Link
                            to={`/hotels/${hotel.slug}`}
                            target="_blank"
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                            title="View hotel"
                          >
                            <FaEye size={15} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleEditHotel(hotel)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                            title="Edit hotel"
                          >
                            <FaEdit size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y divide-gray-100 md:hidden">
              {filteredHotels.map((hotel) => (
                <div key={hotel.id} className="p-4">
                  <div className="flex gap-3">
                    <img
                      src={hotel.thumbnail}
                      alt={hotel.name}
                      className="h-16 w-20 shrink-0 rounded-lg object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-gray-900">
                        {hotel.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {hotel.location?.city || "-"}
                      </p>

                      <div className="mt-2 flex items-center gap-2">
                        <span className="rounded-full bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-700">
                          ★ {hotel.rating?.score || "-"}
                        </span>

                        <span className="text-sm font-medium text-gray-900">
                          ₹{hotel.pricing?.current || "-"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end gap-2">
                    <Link
                      to={`/hotels/${hotel.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                    >
                      <FaEye size={14} />
                      View
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleEditHotel(hotel)}
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                    >
                      <FaEdit size={14} />
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-12 text-center">
            <h3 className="text-base font-semibold text-gray-900">
              No hotels found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your search or filter criteria.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setFeaturedFilter("all");
              }}
              className="mt-4 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminHotels;
