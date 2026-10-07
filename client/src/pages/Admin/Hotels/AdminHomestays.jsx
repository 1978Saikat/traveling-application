import { Link } from "react-router-dom";
import { FaEye, FaEdit, FaTrash, FaPlus, FaTimes } from "react-icons/fa";
import { useMemo, useState } from "react";

import homestays from "@/data/homestays";

const emptyHomestayForm = {
  name: "",
  slug: "",
  type: "Entire Home",
  city: "",
  state: "",
  country: "India",
  hostName: "",
  price: "",
  featured: false,
  thumbnail: "",
};

const emptyRoomForm = {
  name: "",
  guests: "",
  beds: "",
  size: "",
  price: "",
  originalPrice: "",
  roomsLeft: "",
  popular: false,
  features: "",
};

const emptyFoodForm = {
  name: "",
  description: "",
  mealType: "Breakfast",
  price: "",
  unit: "per person",
  featured: false,
};

const emptyCabForm = {
  name: "",
  vehicleType: "Sedan",
  capacity: "",
  price: "",
  priceUnit: "per trip",
  description: "",
  available: true,
};

const AdminHomestays = () => {
  /*
   * ----------------------------------------------------------
   * Homestay State
   * ----------------------------------------------------------
   */

  const [homestayList, setHomestayList] = useState(
    homestays.map((homestay) => ({
      ...homestay,
      roomTypes: homestay.roomTypes || [],
      foodPackages: homestay.foodPackages || [],
      cabServices: homestay.cabServices || [],
    })),
  );

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingHomestayId, setEditingHomestayId] = useState(null);

  const [newHomestay, setNewHomestay] = useState(emptyHomestayForm);

  const [searchTerm, setSearchTerm] = useState("");
  const [featuredFilter, setFeaturedFilter] = useState("all");

  /*
   * ----------------------------------------------------------
   * Service Management State
   * ----------------------------------------------------------
   */

  const [showRoomForm, setShowRoomForm] = useState(false);
  const [editingRoomId, setEditingRoomId] = useState(null);
  const [roomForm, setRoomForm] = useState(emptyRoomForm);

  const [showFoodForm, setShowFoodForm] = useState(false);
  const [editingFoodId, setEditingFoodId] = useState(null);
  const [foodForm, setFoodForm] = useState(emptyFoodForm);

  const [showCabForm, setShowCabForm] = useState(false);
  const [editingCabId, setEditingCabId] = useState(null);
  const [cabForm, setCabForm] = useState(emptyCabForm);

  /*
   * ----------------------------------------------------------
   * Helpers
   * ----------------------------------------------------------
   */

  const resetHomestayForm = () => {
    setNewHomestay({ ...emptyHomestayForm });
  };

  const resetRoomForm = () => {
    setRoomForm({ ...emptyRoomForm });
    setEditingRoomId(null);
    setShowRoomForm(false);
  };

  const resetFoodForm = () => {
    setFoodForm({ ...emptyFoodForm });
    setEditingFoodId(null);
    setShowFoodForm(false);
  };

  const resetCabForm = () => {
    setCabForm({ ...emptyCabForm });
    setEditingCabId(null);
    setShowCabForm(false);
  };

  const resetServiceForms = () => {
    resetRoomForm();
    resetFoodForm();
    resetCabForm();
  };

  /*
   * ----------------------------------------------------------
   * Create Homestay
   * ----------------------------------------------------------
   */

  const handleCreateHomestay = () => {
    if (
      !newHomestay.name.trim() ||
      !newHomestay.slug.trim() ||
      !newHomestay.type.trim() ||
      !newHomestay.city.trim() ||
      !newHomestay.state.trim() ||
      !newHomestay.hostName.trim() ||
      !newHomestay.price
    ) {
      return;
    }

    const templateHomestay = homestayList[0] || homestays[0];

    const createdHomestay = {
      ...templateHomestay,

      id: `homestay-${Date.now()}`,

      name: newHomestay.name.trim(),

      slug: newHomestay.slug.trim(),

      type: newHomestay.type.trim(),

      featured: newHomestay.featured,

      thumbnail: newHomestay.thumbnail || templateHomestay?.thumbnail || "",

      location: {
        ...templateHomestay?.location,
        city: newHomestay.city.trim(),
        state: newHomestay.state.trim(),
        country: newHomestay.country.trim(),
      },

      host: {
        ...templateHomestay?.host,
        name: newHomestay.hostName.trim(),
      },

      pricing: {
        ...templateHomestay?.pricing,
        current: Number(newHomestay.price),
      },

      rating: {
        ...templateHomestay?.rating,
        score: 0,
        reviews: 0,
      },

      roomTypes: [],
      foodPackages: [],
      cabServices: [],
    };

    setHomestayList((currentHomestays) => [
      ...currentHomestays,
      createdHomestay,
    ]);

    resetHomestayForm();

    setShowCreateForm(false);
  };

  /*
   * ----------------------------------------------------------
   * Edit Homestay
   * ----------------------------------------------------------
   */

  const handleEditHomestay = (homestay) => {
    setEditingHomestayId(homestay.id);

    setNewHomestay({
      name: homestay.name || "",
      slug: homestay.slug || "",
      type: homestay.type || "Entire Home",
      city: homestay.location?.city || "",
      state: homestay.location?.state || "",
      country: homestay.location?.country || "India",
      hostName: homestay.host?.name || "",
      price: homestay.pricing?.current || "",
      featured: homestay.featured || false,
      thumbnail: homestay.thumbnail || "",
    });

    resetServiceForms();

    setShowCreateForm(true);
  };

  /*
   * ----------------------------------------------------------
   * Delete Homestay
   * ----------------------------------------------------------
   */

  const handleDeleteHomestay = (homestayId) => {
    const homestay = homestayList.find((item) => item.id === homestayId);

    if (!homestay) {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${homestay.name}"?`,
    );

    if (!confirmed) {
      return;
    }

    setHomestayList((currentHomestays) =>
      currentHomestays.filter((item) => item.id !== homestayId),
    );

    if (editingHomestayId === homestayId) {
      setEditingHomestayId(null);
      setShowCreateForm(false);
      resetHomestayForm();
      resetServiceForms();
    }
  };

  /*
   * ----------------------------------------------------------
   * Update Homestay
   * ----------------------------------------------------------
   */

  const handleUpdateHomestay = () => {
    if (
      !newHomestay.name.trim() ||
      !newHomestay.slug.trim() ||
      !newHomestay.type.trim() ||
      !newHomestay.city.trim() ||
      !newHomestay.state.trim() ||
      !newHomestay.hostName.trim() ||
      !newHomestay.price
    ) {
      return;
    }

    setHomestayList((currentHomestays) =>
      currentHomestays.map((homestay) =>
        homestay.id === editingHomestayId
          ? {
              ...homestay,

              name: newHomestay.name.trim(),

              slug: newHomestay.slug.trim(),

              type: newHomestay.type.trim(),

              featured: newHomestay.featured,

              thumbnail: newHomestay.thumbnail || homestay.thumbnail,

              location: {
                ...homestay.location,
                city: newHomestay.city.trim(),
                state: newHomestay.state.trim(),
                country: newHomestay.country.trim(),
              },

              host: {
                ...homestay.host,
                name: newHomestay.hostName.trim(),
              },

              pricing: {
                ...homestay.pricing,
                current: Number(newHomestay.price),
              },
            }
          : homestay,
      ),
    );

    setEditingHomestayId(null);

    setShowCreateForm(false);

    resetHomestayForm();

    resetServiceForms();
  };

  /*
   * ----------------------------------------------------------
   * Search & Filter
   * ----------------------------------------------------------
   */

  const filteredHomestays = useMemo(() => {
    return homestayList.filter((homestay) => {
      const search = searchTerm.toLowerCase().trim();

      const homestayName = homestay.name?.toLowerCase() || "";

      const homestayCity = homestay.location?.city?.toLowerCase() || "";

      const matchesSearch =
        homestayName.includes(search) || homestayCity.includes(search);

      const matchesFeatured =
        featuredFilter === "all" ||
        (featuredFilter === "featured" && homestay.featured) ||
        (featuredFilter === "regular" && !homestay.featured);

      return matchesSearch && matchesFeatured;
    });
  }, [homestayList, searchTerm, featuredFilter]);

  /*
   * ----------------------------------------------------------
   * Current Editing Homestay
   * ----------------------------------------------------------
   */

  const currentEditingHomestay = homestayList.find(
    (homestay) => homestay.id === editingHomestayId,
  );

  /*
   * ----------------------------------------------------------
   * Room Management
   * ----------------------------------------------------------
   */

  const handleAddRoom = () => {
    if (
      !editingHomestayId ||
      !roomForm.name.trim() ||
      !roomForm.guests ||
      !roomForm.beds.trim() ||
      !roomForm.price
    ) {
      return;
    }

    const newRoom = {
      id: `room-${Date.now()}`,

      name: roomForm.name.trim(),

      guests: Number(roomForm.guests),

      beds: roomForm.beds.trim(),

      size: roomForm.size.trim(),

      price: Number(roomForm.price),

      originalPrice: Number(roomForm.originalPrice || roomForm.price),

      discount: 0,

      roomsLeft: Number(roomForm.roomsLeft || 1),

      popular: roomForm.popular,

      features: roomForm.features
        .split(",")
        .map((feature) => feature.trim())
        .filter(Boolean),
    };

    setHomestayList((currentHomestays) =>
      currentHomestays.map((homestay) =>
        homestay.id === editingHomestayId
          ? {
              ...homestay,
              roomTypes: [...(homestay.roomTypes || []), newRoom],
            }
          : homestay,
      ),
    );

    resetRoomForm();
  };

  const handleEditRoom = (room) => {
    setEditingRoomId(room.id);

    setRoomForm({
      name: room.name || "",
      guests: room.guests || "",
      beds: room.beds || "",
      size: room.size || "",
      price: room.price || "",
      originalPrice: room.originalPrice || "",
      roomsLeft: room.roomsLeft || "",
      popular: room.popular || false,
      features: room.features?.join(", ") || "",
    });

    setShowRoomForm(true);
  };

  const handleUpdateRoom = () => {
    if (
      !editingHomestayId ||
      !editingRoomId ||
      !roomForm.name.trim() ||
      !roomForm.guests ||
      !roomForm.beds.trim() ||
      !roomForm.price
    ) {
      return;
    }

    setHomestayList((currentHomestays) =>
      currentHomestays.map((homestay) =>
        homestay.id === editingHomestayId
          ? {
              ...homestay,

              roomTypes: (homestay.roomTypes || []).map((room) =>
                room.id === editingRoomId
                  ? {
                      ...room,

                      name: roomForm.name.trim(),

                      guests: Number(roomForm.guests),

                      beds: roomForm.beds.trim(),

                      size: roomForm.size.trim(),

                      price: Number(roomForm.price),

                      originalPrice: Number(
                        roomForm.originalPrice || roomForm.price,
                      ),

                      roomsLeft: Number(roomForm.roomsLeft || 1),

                      popular: roomForm.popular,

                      features: roomForm.features
                        .split(",")
                        .map((feature) => feature.trim())
                        .filter(Boolean),
                    }
                  : room,
              ),
            }
          : homestay,
      ),
    );

    resetRoomForm();
  };

  const handleDeleteRoom = (roomId) => {
    if (!editingHomestayId) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this room?",
    );

    if (!confirmed) {
      return;
    }

    setHomestayList((currentHomestays) =>
      currentHomestays.map((homestay) =>
        homestay.id === editingHomestayId
          ? {
              ...homestay,
              roomTypes: (homestay.roomTypes || []).filter(
                (room) => room.id !== roomId,
              ),
            }
          : homestay,
      ),
    );
  };

  /*
   * ----------------------------------------------------------
   * Food Package Management
   * ----------------------------------------------------------
   */

  const handleAddFoodPackage = () => {
    if (!editingHomestayId || !foodForm.name.trim() || !foodForm.price) {
      return;
    }

    const newFoodPackage = {
      id: `food-${Date.now()}`,

      name: foodForm.name.trim(),

      description: foodForm.description.trim(),

      mealType: foodForm.mealType,

      price: Number(foodForm.price),

      unit: foodForm.unit,

      featured: foodForm.featured,
    };

    setHomestayList((currentHomestays) =>
      currentHomestays.map((homestay) =>
        homestay.id === editingHomestayId
          ? {
              ...homestay,

              foodPackages: [...(homestay.foodPackages || []), newFoodPackage],
            }
          : homestay,
      ),
    );

    resetFoodForm();
  };

  const handleEditFoodPackage = (foodPackage) => {
    setEditingFoodId(foodPackage.id);

    setFoodForm({
      name: foodPackage.name || "",
      description: foodPackage.description || "",
      mealType: foodPackage.mealType || "Breakfast",
      price: foodPackage.price || "",
      unit: foodPackage.unit || "per person",
      featured: foodPackage.featured || false,
    });

    setShowFoodForm(true);
  };

  const handleUpdateFoodPackage = () => {
    if (
      !editingHomestayId ||
      !editingFoodId ||
      !foodForm.name.trim() ||
      !foodForm.price
    ) {
      return;
    }

    setHomestayList((currentHomestays) =>
      currentHomestays.map((homestay) =>
        homestay.id === editingHomestayId
          ? {
              ...homestay,

              foodPackages: (homestay.foodPackages || []).map((foodPackage) =>
                foodPackage.id === editingFoodId
                  ? {
                      ...foodPackage,

                      name: foodForm.name.trim(),

                      description: foodForm.description.trim(),

                      mealType: foodForm.mealType,

                      price: Number(foodForm.price),

                      unit: foodForm.unit,

                      featured: foodForm.featured,
                    }
                  : foodPackage,
              ),
            }
          : homestay,
      ),
    );

    resetFoodForm();
  };

  const handleDeleteFoodPackage = (foodId) => {
    if (!editingHomestayId) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this food package?",
    );

    if (!confirmed) {
      return;
    }

    setHomestayList((currentHomestays) =>
      currentHomestays.map((homestay) =>
        homestay.id === editingHomestayId
          ? {
              ...homestay,

              foodPackages: (homestay.foodPackages || []).filter(
                (foodPackage) => foodPackage.id !== foodId,
              ),
            }
          : homestay,
      ),
    );
  };

  /*
   * ----------------------------------------------------------
   * Cab Service Management
   * ----------------------------------------------------------
   */

  const handleAddCabService = () => {
    if (
      !editingHomestayId ||
      !cabForm.name.trim() ||
      !cabForm.capacity ||
      !cabForm.price
    ) {
      return;
    }

    const newCabService = {
      id: `cab-${Date.now()}`,

      name: cabForm.name.trim(),

      vehicleType: cabForm.vehicleType,

      capacity: Number(cabForm.capacity),

      price: Number(cabForm.price),

      priceUnit: cabForm.priceUnit,

      description: cabForm.description.trim(),

      available: cabForm.available,
    };

    setHomestayList((currentHomestays) =>
      currentHomestays.map((homestay) =>
        homestay.id === editingHomestayId
          ? {
              ...homestay,

              cabServices: [...(homestay.cabServices || []), newCabService],
            }
          : homestay,
      ),
    );

    resetCabForm();
  };

  const handleEditCabService = (cabService) => {
    setEditingCabId(cabService.id);

    setCabForm({
      name: cabService.name || "",
      vehicleType: cabService.vehicleType || "Sedan",
      capacity: cabService.capacity || "",
      price: cabService.price || "",
      priceUnit: cabService.priceUnit || "per trip",
      description: cabService.description || "",
      available:
        cabService.available === undefined ? true : cabService.available,
    });

    setShowCabForm(true);
  };

  const handleUpdateCabService = () => {
    if (
      !editingHomestayId ||
      !editingCabId ||
      !cabForm.name.trim() ||
      !cabForm.capacity ||
      !cabForm.price
    ) {
      return;
    }

    setHomestayList((currentHomestays) =>
      currentHomestays.map((homestay) =>
        homestay.id === editingHomestayId
          ? {
              ...homestay,

              cabServices: (homestay.cabServices || []).map((cabService) =>
                cabService.id === editingCabId
                  ? {
                      ...cabService,

                      name: cabForm.name.trim(),

                      vehicleType: cabForm.vehicleType,

                      capacity: Number(cabForm.capacity),

                      price: Number(cabForm.price),

                      priceUnit: cabForm.priceUnit,

                      description: cabForm.description.trim(),

                      available: cabForm.available,
                    }
                  : cabService,
              ),
            }
          : homestay,
      ),
    );

    resetCabForm();
  };

  const handleDeleteCabService = (cabId) => {
    if (!editingHomestayId) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this cab service?",
    );

    if (!confirmed) {
      return;
    }

    setHomestayList((currentHomestays) =>
      currentHomestays.map((homestay) =>
        homestay.id === editingHomestayId
          ? {
              ...homestay,

              cabServices: (homestay.cabServices || []).filter(
                (cabService) => cabService.id !== cabId,
              ),
            }
          : homestay,
      ),
    );
  };

  return (
    <div>
      {/* ======================================================
          CREATE / EDIT HOMESTAY FORM
      ====================================================== */}

      {showCreateForm && (
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {editingHomestayId ? "Edit Homestay" : "Add New Homestay"}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {editingHomestayId
                  ? "Update homestay information and manage its services."
                  : "Add a new homestay to the platform."}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowCreateForm(false);
                setEditingHomestayId(null);
                resetHomestayForm();
                resetServiceForms();
              }}
              className="text-gray-500 transition hover:text-gray-900"
              title="Close"
            >
              <FaTimes size={18} />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Homestay Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Homestay Name
              </label>

              <input
                type="text"
                value={newHomestay.name}
                onChange={(e) =>
                  setNewHomestay({
                    ...newHomestay,
                    name: e.target.value,
                  })
                }
                placeholder="Enter homestay name"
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
                value={newHomestay.slug}
                onChange={(e) =>
                  setNewHomestay({
                    ...newHomestay,
                    slug: e.target.value,
                  })
                }
                placeholder="homestay-name-slug"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            {/* Type */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Type
              </label>

              <select
                value={newHomestay.type}
                onChange={(e) =>
                  setNewHomestay({
                    ...newHomestay,
                    type: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              >
                <option value="Entire Home">Entire Home</option>

                <option value="Private Room">Private Room</option>
              </select>
            </div>

            {/* Host Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Host Name
              </label>

              <input
                type="text"
                value={newHomestay.hostName}
                onChange={(e) =>
                  setNewHomestay({
                    ...newHomestay,
                    hostName: e.target.value,
                  })
                }
                placeholder="Enter host name"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
            </div>

            {/* Homestay Image */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Homestay Image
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

                  setNewHomestay({
                    ...newHomestay,
                    thumbnail: imageUrl,
                  });
                }}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition file:mr-4 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm file:font-medium hover:file:bg-gray-200 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />

              {newHomestay.thumbnail && (
                <div className="mt-3">
                  <p className="mb-2 text-xs font-medium text-gray-500">
                    Image Preview
                  </p>

                  <img
                    src={newHomestay.thumbnail}
                    alt="Homestay preview"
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
                value={newHomestay.city}
                onChange={(e) =>
                  setNewHomestay({
                    ...newHomestay,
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
                value={newHomestay.state}
                onChange={(e) =>
                  setNewHomestay({
                    ...newHomestay,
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
                value={newHomestay.country}
                onChange={(e) =>
                  setNewHomestay({
                    ...newHomestay,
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
                value={newHomestay.price}
                onChange={(e) =>
                  setNewHomestay({
                    ...newHomestay,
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
                  checked={newHomestay.featured}
                  onChange={(e) =>
                    setNewHomestay({
                      ...newHomestay,
                      featured: e.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded border-gray-300"
                />

                <span className="text-sm font-medium text-gray-700">
                  Mark this homestay as featured
                </span>
              </label>
            </div>
          </div>

          {/* ==================================================
              ROOMS / FOOD / CAB MANAGEMENT
          ================================================== */}

          {editingHomestayId && (
            <div className="mt-8 border-t border-gray-200 pt-6">
              <div>
                <h3 className="text-base font-semibold text-gray-900">
                  Homestay Services
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Manage rooms, food packages and cab services for this
                  homestay.
                </p>
              </div>

              {/* ==================================================
                  ROOMS
              ================================================== */}

              <div className="mt-6 rounded-xl border border-gray-200">
                <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">Rooms</h4>

                    <p className="mt-1 text-xs text-gray-500">
                      Manage room types available at this homestay.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingRoomId(null);
                      setRoomForm({ ...emptyRoomForm });
                      setShowRoomForm(true);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                  >
                    <FaPlus size={12} />
                    Add Room
                  </button>
                </div>

                {showRoomForm && (
                  <div className="border-b border-gray-200 bg-gray-50 p-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {/* Room Name */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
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
                          placeholder="Deluxe Room"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Guests */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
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
                          placeholder="2"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Beds */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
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
                          placeholder="1 King Bed"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Size */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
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
                          placeholder="320 sq.ft"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Price */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Current Price
                        </label>

                        <input
                          type="number"
                          value={roomForm.price}
                          onChange={(e) =>
                            setRoomForm({
                              ...roomForm,
                              price: e.target.value,
                            })
                          }
                          placeholder="2999"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Original Price */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Original Price
                        </label>

                        <input
                          type="number"
                          value={roomForm.originalPrice}
                          onChange={(e) =>
                            setRoomForm({
                              ...roomForm,
                              originalPrice: e.target.value,
                            })
                          }
                          placeholder="3999"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Rooms Left */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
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
                          placeholder="3"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Features */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Features
                        </label>

                        <input
                          type="text"
                          value={roomForm.features}
                          onChange={(e) =>
                            setRoomForm({
                              ...roomForm,
                              features: e.target.value,
                            })
                          }
                          placeholder="Free WiFi, Breakfast, Mountain View"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />

                        <p className="mt-1 text-xs text-gray-500">
                          Separate features with commas.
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

                          <span className="text-sm font-medium text-gray-700">
                            Mark as popular room
                          </span>
                        </label>
                      </div>
                    </div>

                    <div className="mt-4 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={resetRoomForm}
                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-white"
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        onClick={
                          editingRoomId ? handleUpdateRoom : handleAddRoom
                        }
                        className="rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                      >
                        {editingRoomId ? "Update Room" : "Add Room"}
                      </button>
                    </div>
                  </div>
                )}

                {(currentEditingHomestay?.roomTypes || []).length > 0 ? (
                  <div className="divide-y divide-gray-100">
                    {currentEditingHomestay.roomTypes.map((room) => (
                      <div key={room.id} className="p-4">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h5 className="font-medium text-gray-900">
                                {room.name}
                              </h5>

                              {room.popular && (
                                <span className="rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700">
                                  Popular
                                </span>
                              )}
                            </div>

                            <p className="mt-1 text-sm text-gray-500">
                              {room.guests} guests · {room.beds}
                              {room.size ? ` · ${room.size}` : ""}
                            </p>

                            <p className="mt-1 text-sm font-medium text-gray-900">
                              ₹{room.price}
                            </p>

                            {room.features?.length > 0 && (
                              <p className="mt-2 text-xs text-gray-500">
                                {room.features.join(" · ")}
                              </p>
                            )}
                          </div>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditRoom(room)}
                              className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteRoom(room.id)}
                              className="rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center">
                    <p className="text-sm text-gray-500">No rooms added yet.</p>
                  </div>
                )}
              </div>

              {/* ==================================================
                  FOOD PACKAGES
              ================================================== */}

              <div className="mt-6 rounded-xl border border-gray-200">
                <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Food Packages
                    </h4>

                    <p className="mt-1 text-xs text-gray-500">
                      Manage meals and food packages offered by the homestay.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingFoodId(null);
                      setFoodForm({ ...emptyFoodForm });
                      setShowFoodForm(true);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                  >
                    <FaPlus size={12} />
                    Add Food Package
                  </button>
                </div>

                {showFoodForm && (
                  <div className="border-b border-gray-200 bg-gray-50 p-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {/* Food Name */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Package Name
                        </label>

                        <input
                          type="text"
                          value={foodForm.name}
                          onChange={(e) =>
                            setFoodForm({
                              ...foodForm,
                              name: e.target.value,
                            })
                          }
                          placeholder="Traditional Breakfast"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Meal Type */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Meal Type
                        </label>

                        <select
                          value={foodForm.mealType}
                          onChange={(e) =>
                            setFoodForm({
                              ...foodForm,
                              mealType: e.target.value,
                            })
                          }
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        >
                          <option value="Breakfast">Breakfast</option>

                          <option value="Lunch">Lunch</option>

                          <option value="Dinner">Dinner</option>

                          <option value="Full Day">Full Day</option>
                        </select>
                      </div>

                      {/* Price */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Price
                        </label>

                        <input
                          type="number"
                          value={foodForm.price}
                          onChange={(e) =>
                            setFoodForm({
                              ...foodForm,
                              price: e.target.value,
                            })
                          }
                          placeholder="599"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Unit */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Price Unit
                        </label>

                        <select
                          value={foodForm.unit}
                          onChange={(e) =>
                            setFoodForm({
                              ...foodForm,
                              unit: e.target.value,
                            })
                          }
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        >
                          <option value="per person">Per Person</option>

                          <option value="per meal">Per Meal</option>

                          <option value="per day">Per Day</option>
                        </select>
                      </div>

                      {/* Description */}
                      <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Description
                        </label>

                        <textarea
                          value={foodForm.description}
                          onChange={(e) =>
                            setFoodForm({
                              ...foodForm,
                              description: e.target.value,
                            })
                          }
                          placeholder="Describe what is included..."
                          rows={3}
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Featured */}
                      <div className="md:col-span-2">
                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={foodForm.featured}
                            onChange={(e) =>
                              setFoodForm({
                                ...foodForm,
                                featured: e.target.checked,
                              })
                            }
                            className="h-4 w-4 rounded border-gray-300"
                          />

                          <span className="text-sm font-medium text-gray-700">
                            Mark as featured food package
                          </span>
                        </label>
                      </div>
                    </div>

                    <div className="mt-4 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={resetFoodForm}
                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-white"
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        onClick={
                          editingFoodId
                            ? handleUpdateFoodPackage
                            : handleAddFoodPackage
                        }
                        className="rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                      >
                        {editingFoodId ? "Update Package" : "Add Package"}
                      </button>
                    </div>
                  </div>
                )}

                {(currentEditingHomestay?.foodPackages || []).length > 0 ? (
                  <div className="divide-y divide-gray-100">
                    {currentEditingHomestay.foodPackages.map((foodPackage) => (
                      <div key={foodPackage.id} className="p-4">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h5 className="font-medium text-gray-900">
                                {foodPackage.name}
                              </h5>

                              {foodPackage.featured && (
                                <span className="rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700">
                                  Featured
                                </span>
                              )}
                            </div>

                            <p className="mt-1 text-sm text-gray-500">
                              {foodPackage.mealType} · ₹{foodPackage.price}{" "}
                              {foodPackage.unit}
                            </p>

                            {foodPackage.description && (
                              <p className="mt-2 text-xs text-gray-500">
                                {foodPackage.description}
                              </p>
                            )}
                          </div>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditFoodPackage(foodPackage)}
                              className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDeleteFoodPackage(foodPackage.id)
                              }
                              className="rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center">
                    <p className="text-sm text-gray-500">
                      No food packages added yet.
                    </p>
                  </div>
                )}
              </div>

              {/* ==================================================
                  CAB SERVICES
              ================================================== */}

              <div className="mt-6 rounded-xl border border-gray-200">
                <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Cab Services
                    </h4>

                    <p className="mt-1 text-xs text-gray-500">
                      Manage pickup, drop and local cab services.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingCabId(null);
                      setCabForm({ ...emptyCabForm });
                      setShowCabForm(true);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                  >
                    <FaPlus size={12} />
                    Add Cab Service
                  </button>
                </div>

                {showCabForm && (
                  <div className="border-b border-gray-200 bg-gray-50 p-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {/* Cab Name */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Service Name
                        </label>

                        <input
                          type="text"
                          value={cabForm.name}
                          onChange={(e) =>
                            setCabForm({
                              ...cabForm,
                              name: e.target.value,
                            })
                          }
                          placeholder="Airport Pickup"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Vehicle Type */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Vehicle Type
                        </label>

                        <select
                          value={cabForm.vehicleType}
                          onChange={(e) =>
                            setCabForm({
                              ...cabForm,
                              vehicleType: e.target.value,
                            })
                          }
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        >
                          <option value="Sedan">Sedan</option>

                          <option value="SUV">SUV</option>

                          <option value="Hatchback">Hatchback</option>

                          <option value="Tempo Traveller">
                            Tempo Traveller
                          </option>
                        </select>
                      </div>

                      {/* Capacity */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Passenger Capacity
                        </label>

                        <input
                          type="number"
                          min="1"
                          value={cabForm.capacity}
                          onChange={(e) =>
                            setCabForm({
                              ...cabForm,
                              capacity: e.target.value,
                            })
                          }
                          placeholder="4"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Price */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Price
                        </label>

                        <input
                          type="number"
                          value={cabForm.price}
                          onChange={(e) =>
                            setCabForm({
                              ...cabForm,
                              price: e.target.value,
                            })
                          }
                          placeholder="1499"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Price Unit */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Price Unit
                        </label>

                        <select
                          value={cabForm.priceUnit}
                          onChange={(e) =>
                            setCabForm({
                              ...cabForm,
                              priceUnit: e.target.value,
                            })
                          }
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        >
                          <option value="per trip">Per Trip</option>

                          <option value="per day">Per Day</option>

                          <option value="per hour">Per Hour</option>
                        </select>
                      </div>

                      {/* Description */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Description
                        </label>

                        <input
                          type="text"
                          value={cabForm.description}
                          onChange={(e) =>
                            setCabForm({
                              ...cabForm,
                              description: e.target.value,
                            })
                          }
                          placeholder="Airport pickup and drop"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                        />
                      </div>

                      {/* Available */}
                      <div className="md:col-span-2">
                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={cabForm.available}
                            onChange={(e) =>
                              setCabForm({
                                ...cabForm,
                                available: e.target.checked,
                              })
                            }
                            className="h-4 w-4 rounded border-gray-300"
                          />

                          <span className="text-sm font-medium text-gray-700">
                            Service currently available
                          </span>
                        </label>
                      </div>
                    </div>

                    <div className="mt-4 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={resetCabForm}
                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-white"
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        onClick={
                          editingCabId
                            ? handleUpdateCabService
                            : handleAddCabService
                        }
                        className="rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                      >
                        {editingCabId ? "Update Service" : "Add Service"}
                      </button>
                    </div>
                  </div>
                )}

                {(currentEditingHomestay?.cabServices || []).length > 0 ? (
                  <div className="divide-y divide-gray-100">
                    {currentEditingHomestay.cabServices.map((cabService) => (
                      <div key={cabService.id} className="p-4">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h5 className="font-medium text-gray-900">
                                {cabService.name}
                              </h5>

                              <span
                                className={`rounded-full px-2 py-1 text-xs font-medium ${
                                  cabService.available
                                    ? "bg-green-50 text-green-700"
                                    : "bg-gray-100 text-gray-600"
                                }`}
                              >
                                {cabService.available
                                  ? "Available"
                                  : "Unavailable"}
                              </span>
                            </div>

                            <p className="mt-1 text-sm text-gray-500">
                              {cabService.vehicleType} · {cabService.capacity}{" "}
                              passengers · ₹{cabService.price}{" "}
                              {cabService.priceUnit}
                            </p>

                            {cabService.description && (
                              <p className="mt-2 text-xs text-gray-500">
                                {cabService.description}
                              </p>
                            )}
                          </div>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditCabService(cabService)}
                              className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDeleteCabService(cabService.id)
                              }
                              className="rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center">
                    <p className="text-sm text-gray-500">
                      No cab services added yet.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================================================
              FORM ACTIONS
          ================================================== */}

          <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={() => {
                setShowCreateForm(false);
                setEditingHomestayId(null);
                resetHomestayForm();
                resetServiceForms();
              }}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={
                editingHomestayId ? handleUpdateHomestay : handleCreateHomestay
              }
              className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              {editingHomestayId ? "Update Homestay" : "Create Homestay"}
            </button>
          </div>
        </div>
      )}

      {/* ======================================================
          PAGE HEADER
      ====================================================== */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-gray-500">Management</p>

          <h1 className="mt-1 text-2xl font-bold text-gray-900">Homestays</h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage all homestays available on the Traveling platform.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingHomestayId(null);

            resetHomestayForm();

            resetServiceForms();

            setShowCreateForm(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          <FaPlus size={12} />
          Add Homestay
        </button>
      </div>

      {/* ======================================================
          HOMESTAYS SUMMARY
      ====================================================== */}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Total Homestays */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Homestays</p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {homestayList.length}
          </p>
        </div>

        {/* Active Homestays */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Active Homestays</p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {homestayList.length}
          </p>
        </div>

        {/* Featured Homestays */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Featured Homestays</p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {homestayList.filter((homestay) => homestay.featured).length}
          </p>
        </div>
      </div>

      {/* ======================================================
          SEARCH & FILTER
      ====================================================== */}

      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          {/* Search */}
          <div className="flex-1">
            <label
              htmlFor="homestay-search"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Search Homestays
            </label>

            <input
              id="homestay-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by homestay name or city..."
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
            />
          </div>

          {/* Featured Filter */}
          <div className="w-full md:w-56">
            <label
              htmlFor="homestay-featured-filter"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Property Status
            </label>

            <select
              id="homestay-featured-filter"
              value={featuredFilter}
              onChange={(e) => setFeaturedFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
            >
              <option value="all">All Homestays</option>

              <option value="featured">Featured Homestays</option>

              <option value="regular">Regular Homestays</option>
            </select>
          </div>
        </div>
      </div>

      {/* ======================================================
          RESULT COUNT
      ====================================================== */}

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-medium text-gray-900">
            {filteredHomestays.length}
          </span>{" "}
          of{" "}
          <span className="font-medium text-gray-900">
            {homestayList.length}
          </span>{" "}
          homestays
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

      {/* ======================================================
          HOMESTAYS TABLE
      ====================================================== */}

      <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-base font-semibold text-gray-900">
            Homestay List
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            All homestays currently available on the platform.
          </p>
        </div>

        {filteredHomestays.length > 0 ? (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead className="border-b border-gray-200 bg-gray-50">
                  <tr>
                    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Homestay
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Location
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Host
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
                  {filteredHomestays.map((homestay) => (
                    <tr
                      key={homestay.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={homestay.thumbnail}
                            alt={homestay.name}
                            className="h-12 w-16 rounded-lg object-cover"
                          />

                          <div>
                            <p className="font-medium text-gray-900">
                              {homestay.name}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              {homestay.type}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {homestay.location?.city || "-"}
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {homestay.host?.name || "-"}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-yellow-50 px-2.5 py-1 text-xs font-medium text-yellow-700">
                          ★ {homestay.rating?.score || "-"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-gray-900">
                        ₹{homestay.pricing?.current || "-"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <Link
                            to={`/homestays/${homestay.slug}`}
                            target="_blank"
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                            title="View homestay"
                          >
                            <FaEye size={15} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleEditHomestay(homestay)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                            title="Edit homestay"
                          >
                            <FaEdit size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteHomestay(homestay.id)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                            title="Delete homestay"
                          >
                            <FaTrash size={14} />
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
              {filteredHomestays.map((homestay) => (
                <div key={homestay.id} className="p-4">
                  <div className="flex gap-3">
                    <img
                      src={homestay.thumbnail}
                      alt={homestay.name}
                      className="h-16 w-20 shrink-0 rounded-lg object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-gray-900">
                        {homestay.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {homestay.location?.city || "-"}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Host: {homestay.host?.name || "-"}
                      </p>

                      <div className="mt-2 flex items-center gap-2">
                        <span className="rounded-full bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-700">
                          ★ {homestay.rating?.score || "-"}
                        </span>

                        <span className="text-sm font-medium text-gray-900">
                          ₹{homestay.pricing?.current || "-"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end gap-2">
                    <Link
                      to={`/homestays/${homestay.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                    >
                      <FaEye size={14} />
                      View
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleEditHomestay(homestay)}
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                    >
                      <FaEdit size={14} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteHomestay(homestay.id)}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      <FaTrash size={14} />
                      Delete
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
              No homestays found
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

export default AdminHomestays;
