import { AnimatePresence, motion } from "framer-motion";
import {
  XMarkIcon,
  MapPinIcon,
  CalendarDaysIcon,
  UserGroupIcon,
  BuildingOffice2Icon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

export default function SearchFilterModal({
  isOpen,
  onClose,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="
              fixed
              inset-0
              z-[999]
              bg-black/60
              backdrop-blur-sm
            "
          />

          {/* Modal */}
          <motion.div
            initial={{
              opacity: 0,
              y: 80,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 80,
            }}
            transition={{
              duration: 0.25,
            }}
            className="
              fixed
              inset-x-0
              bottom-0
              z-[1000]

              flex
              max-h-[92dvh]
              flex-col

              overflow-hidden

              rounded-t-[32px]
              bg-white
              shadow-2xl

              md:left-1/2
              md:top-1/2
              md:bottom-auto
              md:w-[720px]
              md:max-w-[92vw]
              md:-translate-x-1/2
              md:-translate-y-1/2
              md:rounded-[32px]
            "
          >
            {/* Mobile Handle */}
            <div className="flex justify-center py-3 md:hidden">
              <div
                className="
                  h-1.5
                  w-16
                  rounded-full
                  bg-gray-300
                "
              />
            </div>

            {/* Header */}
            <div
              className="
                shrink-0
                border-b
                border-gray-200
                bg-white
                px-5
                py-5
              "
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2
                    className="
                      text-2xl
                      font-bold
                      text-slate-900
                    "
                  >
                    Search Filters
                  </h2>

                  <p
                    className="
                      mt-1
                      text-sm
                      text-gray-500
                    "
                  >
                    Find your perfect stay
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="
                    rounded-full
                    p-2
                    transition
                    hover:bg-gray-100
                  "
                >
                  <XMarkIcon className="h-7 w-7" />
                </button>
              </div>
            </div>

            {/* Scroll Area */}
            <div
              className="
                flex-1
                overflow-y-auto
                overscroll-contain
                px-5
                py-6

                [scrollbar-width:none]
                [-ms-overflow-style:none]
              "
            >
              <div className="space-y-5">
                {/* Destination */}
                <div
                  className="
                    rounded-2xl
                    border
                    border-gray-200
                    p-5
                    transition
                    hover:border-sky-500
                  "
                >
                  <div className="flex items-center gap-4">
                    <MapPinIcon className="h-7 w-7 text-sky-600" />

                    <div className="flex-1">
                      <p className="text-sm text-gray-500">Destination</p>

                      <input
                        type="text"
                        placeholder="Where are you going?"
                        className="
                          mt-1
                          w-full
                          bg-transparent
                          text-lg
                          font-semibold
                          outline-none
                        "
                      />
                    </div>
                  </div>
                </div>

                {/* Dates */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div
                    className="
                      rounded-2xl
                      border
                      border-gray-200
                      p-5
                      transition
                      hover:border-sky-500
                    "
                  >
                    <div className="flex items-center gap-4">
                      <CalendarDaysIcon className="h-7 w-7 text-sky-600" />

                      <div>
                        <p className="text-sm text-gray-500">Check-in</p>

                        <p className="mt-1 font-semibold">Select Date</p>
                      </div>
                    </div>
                  </div>

                  <div
                    className="
                      rounded-2xl
                      border
                      border-gray-200
                      p-5
                      transition
                      hover:border-sky-500
                    "
                  >
                    <div className="flex items-center gap-4">
                      <CalendarDaysIcon className="h-7 w-7 text-sky-600" />

                      <div>
                        <p className="text-sm text-gray-500">Check-out</p>

                        <p className="mt-1 font-semibold">Select Date</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Guests */}
                <div
                  className="
                    rounded-2xl
                    border
                    border-gray-200
                    p-5
                    transition
                    hover:border-sky-500
                  "
                >
                  <div className="flex items-center gap-4">
                    <UserGroupIcon className="h-7 w-7 text-sky-600" />

                    <div>
                      <p className="text-sm text-gray-500">Guests</p>

                      <p className="mt-1 font-semibold">2 Adults • 1 Room</p>
                    </div>
                  </div>
                </div>

                {/* Service */}
                <div
                  className="
                    rounded-2xl
                    border
                    border-gray-200
                    p-5
                    transition
                    hover:border-sky-500
                  "
                >
                  <div className="flex items-center gap-4">
                    <BuildingOffice2Icon className="h-7 w-7 text-sky-600" />

                    <div>
                      <p className="text-sm text-gray-500">Service</p>

                      <p className="mt-1 font-semibold">All Services</p>
                    </div>
                  </div>
                </div>

                {/* Bottom spacing so the footer never overlaps */}
                <div className="h-2" />
              </div>
            </div>

            {/* Footer */}
            <div
              className="
                shrink-0
                border-t
                border-gray-200
                bg-white
                px-5
                py-4
              "
            >
              <button
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3

                  rounded-2xl
                  bg-sky-600

                  py-4

                  text-lg
                  font-semibold
                  text-white

                  transition
                  duration-200

                  hover:bg-sky-700
                "
              >
                <MagnifyingGlassIcon className="h-6 w-6" />
                Search
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}