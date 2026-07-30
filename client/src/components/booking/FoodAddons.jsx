/* ==========================================================
   FoodAddons.jsx

   Purpose:
   --------
   Display optional meal packages that guests can add
   to their booking.

   Features:
   ---------
   • Responsive Card Layout
   • Package Image
   • Package Name
   • Description
   • Included Meals
   • Price
   • Add Button

   Future Enhancements:
   --------------------
   • React State
   • Multiple Selection
   • Quantity Selector
   • Price Calculation
   • Backend Integration

   Learning Notes:
   ---------------
   We are creating the UI first.

   Later we will connect these cards with React state
   so that users can select meal packages and update
   the booking summary automatically.

========================================================== */

import { FaUtensils, FaCircleCheck } from "react-icons/fa6";

/* ==========================================================
   Food Package Data

   Why use an Array?

   Instead of writing three separate cards,
   we store all package information inside an array.

   Later we simply render everything using map().

========================================================== */

const foodPackages = [
  {
    id: 1,

    name: "Breakfast Package",

    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop&q=80",

    description:
      "Start your day with a delicious buffet breakfast prepared by our chefs.",

    meals: [
      "Breakfast Buffet",
      "Tea / Coffee",
      "Fresh Juice",
      "Seasonal Fruits",
    ],

    price: 799,
  },

  {
    id: 2,

    name: "Half Board",

    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&auto=format&fit=crop&q=80",

    description:
      "Enjoy breakfast and dinner with a wide selection of local and international cuisine.",

    meals: ["Breakfast", "Dinner", "Dessert", "Tea / Coffee"],

    price: 1499,
  },

  {
    id: 3,

    name: "Full Board",

    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop&q=80",

    description:
      "Complete dining experience including breakfast, lunch and dinner.",

    meals: ["Breakfast", "Lunch", "Dinner", "Dessert"],

    price: 2299,
  },

  {
    id: 4,

    name: "Dinner Buffet",

    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&auto=format&fit=crop&q=80",

    description:
      "Enjoy breakfast and dinner with a wide selection of local and international cuisine.",

    meals: ["Breakfast", "Dinner", "Dessert", "Tea / Coffee"],

    price: 2499,
  },
];

export default function FoodAddons() {
  return (
    <section
      className="
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-4
        md:p-8
        shadow-sm
      "
    >
      {/* ==========================================
          Section Header
      ========================================== */}

      <div className="flex items-center gap-4">
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center

            rounded-full

            bg-orange-100

            text-orange-600
          "
        >
          <FaUtensils className="text-xl" />
        </div>

        <div>
          <h2
            className="
              text-1xl
              md:text-2xl
              font-bold
              text-slate-900
            "
          >
            Food Add-ons
          </h2>

          <p
            className="
              mt-1
              text-gray-500
            "
          >
            Enhance your stay with delicious meal packages.
          </p>
        </div>
      </div>

      {/* ==========================================
          Food Package Cards

          Layout: Food package cards stacked in rows
      ========================================== */}

      <div
        className="
          mt-10

          grid
          gap-6

          md:grid-cols-1
          xl:grid-cols-2
        "
      >
        {foodPackages.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </section>
  );
}

/* ==========================================================
   FoodCard Component

   This reusable component displays
   one food package.

========================================================== */

function FoodCard({ food }) {
  return (
    <article
      className="
        flex
        h-auto
        xl:h-full
        lg:h-full
        flex-col

        overflow-hidden

        rounded-3xl

        border
        border-gray-200

        bg-white

        shadow-sm

        transition
        duration-300

        hover:shadow-lg
      "
    >
      {/* ==========================================
          Food Image
      ========================================== */}

      <div className="overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
          className="
            h-52
            w-full
            object-cover

            transition
            duration-500

            hover:scale-105
          "
        />
      </div>

      {/* ==========================================
          Card Content
      ========================================== */}

      <div className="p-6 flex flex-col h-full">
        {/* Package Name */}

        <h3
          className="
            text-1xl
            md:text-2xl
            font-bold
            text-slate-900
          "
        >
          {food.name}
        </h3>

        {/* Description */}

        <p
          className="
            mt-3

            text-sm
            leading-6

            text-gray-600
          "
        >
          {food.description}
        </p>

        {/* ======================================
            Included Meals
        ======================================= */}

        <div className="mt-6">
          <h4
            className="
              text-sm
              font-semibold
              uppercase
              tracking-wide

              text-slate-700
            "
          >
            Included
          </h4>

          <div
            className="
              mt-3

              grid
              grid-cols-1
              md:grid-cols-2

              gap-3
            "
          >
            {food.meals.map((meal) => (
              <div
                key={meal}
                className="
                  flex
                  items-center
                  gap-2
                "
              >
                <FaCircleCheck
                  className="
                    text-green-600
                    shrink-0
                  "
                />

                <span
                  className="
                    text-sm
                    text-slate-700
                  "
                >
                  {meal}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ======================================
            Price & Button
        ======================================= */}

        <div
          className="
            flex
            mt-auto
            items-center
            justify-between

            border-t
            border-gray-200

            pt-3
            md:pt-6
          "
        >
          {/* Price */}

          <div>
            <p
              className="
                text-sm
                text-gray-500
              "
            >
              Per Guest
            </p>

            <h4
              className="
                mt-1

                text-3xl
                font-bold

                text-slate-900
              "
            >
              ₹{food.price.toLocaleString("en-IN")}
            </h4>
          </div>

          {/* Button */}

          <button
            type="button"
            className="
              rounded-xl

              bg-orange-500

              px-6
              py-3

              font-semibold
              text-white

              transition
              duration-300

              hover:bg-orange-600
              hover:shadow-lg
            "
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
