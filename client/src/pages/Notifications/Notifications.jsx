import { Link } from "react-router-dom";
import { FaBell, FaCheckCircle, FaTag, FaGlobeAsia } from "react-icons/fa";

import SEO from "@/components/seo/SEO";
import StructuredData from "@/components/seo/StructuredData";

export default function Notifications() {
  const notifications = [
    {
      id: 1,
      title: "Booking Confirmed",
      message: "Your hotel booking has been confirmed.",
      time: "10 min ago",
      icon: FaCheckCircle,
    },
    {
      id: 2,
      title: "Special Offer",
      message: "Get up to 20% off on selected stays.",
      time: "1 hour ago",
      icon: FaTag,
    },
    {
      id: 3,
      title: "TravelMate Update",
      message: "New destinations are now available.",
      time: "Yesterday",
      icon: FaGlobeAsia,
    },
  ];

  return (
    <>
      <SEO
        title="Notifications | TravelMate"
        description="View your latest TravelMate notifications and updates."
        keywords={[
          "TravelMate Notifications",
          "Travel Updates",
          "Booking Notifications",
        ]}
        canonical="/notifications"
      />

      <StructuredData
        type="WebPage"
        data={{
          name: "TravelMate Notifications",
          description: "View your latest TravelMate notifications and updates.",
        }}
      />

      <section className="min-h-[calc(100vh-64px)] bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                <FaBell size={20} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  Notifications
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Your latest updates and notifications
                </p>
              </div>
            </div>
          </div>

          {/* Notifications List */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {notifications.map((notification, index) => {
              const Icon = notification.icon;

              return (
                <div
                  key={notification.id}
                  className={`flex gap-4 px-5 py-5 sm:px-6 ${
                    index !== notifications.length - 1
                      ? "border-b border-slate-100"
                      : ""
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                    <Icon size={17} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                        {notification.title}
                      </h2>

                      <span className="text-xs text-slate-400">
                        {notification.time}
                      </span>
                    </div>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {notification.message}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Back Link */}
          <div className="mt-6">
            <Link
              to="/"
              className="text-sm font-medium text-sky-600 transition hover:text-sky-700"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
