import { useState } from "react";
import {
  FaBell,
  FaCalendarAlt,
  FaCheck,
  FaCog,
  FaEye,
  FaEyeSlash,
  FaGlobe,
  FaLock,
  FaRedo,
  FaSave,
  FaShieldAlt,
  FaTimes,
} from "react-icons/fa";

const defaultSettings = {
  websiteName: "TravelNest",
  websiteEmail: "support@travelnest.com",
  phone: "+91 98765 43210",
  currency: "INR",
  timezone: "Asia/Kolkata",

  bookingStatus: "Enabled",
  minBookingDays: 1,
  maxBookingDays: 30,
  cancellationPolicy: "Flexible",

  emailNotifications: true,
  bookingNotifications: true,
  reviewNotifications: true,

  adminEmail: "admin@travelnest.com",
  twoFactorAuth: false,
};

const AdminSettings = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);
  const [reset, setReset] = useState(false);

  // Change Password Modal
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
    setReset(false);
  };

  const handleToggle = (name) => {
    setSettings((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));

    setSaved(false);
    setReset(false);
  };

  const handleSave = (e) => {
    e.preventDefault();

    setSaved(true);
    setReset(false);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings to their default values?",
    );

    if (!confirmed) {
      return;
    }

    setSettings(defaultSettings);
    setSaved(false);
    setReset(true);

    setTimeout(() => {
      setReset(false);
    }, 3000);
  };

  // -----------------------------
  // Change Password
  // -----------------------------

  const openPasswordModal = () => {
    setPasswordData({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setShowPasswords({
      oldPassword: false,
      newPassword: false,
      confirmPassword: false,
    });

    setPasswordError("");
    setPasswordSuccess(false);
    setShowPasswordModal(true);
  };

  const closePasswordModal = () => {
    setShowPasswordModal(false);
    setPasswordError("");
    setPasswordSuccess(false);
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPasswordError("");
    setPasswordSuccess(false);
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    const { oldPassword, newPassword, confirmPassword } = passwordData;

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill in all password fields.");
      return;
    }

    if (oldPassword === newPassword) {
      setPasswordError("New password must be different from the old password.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirm password do not match.");
      return;
    }

    // Frontend-only simulation.
    setPasswordError("");
    setPasswordSuccess(true);

    setPasswordData({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setTimeout(() => {
      setShowPasswordModal(false);
      setPasswordSuccess(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <FaCog />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your website, booking, notification and security settings.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* General Settings */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <FaGlobe />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                General Settings
              </h2>

              <p className="text-sm text-gray-500">
                Basic website information and regional settings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Website Name */}
            <div>
              <label
                htmlFor="websiteName"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Website Name
              </label>

              <input
                id="websiteName"
                name="websiteName"
                type="text"
                value={settings.websiteName}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Website Email */}
            <div>
              <label
                htmlFor="websiteEmail"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Website Email
              </label>

              <input
                id="websiteEmail"
                name="websiteEmail"
                type="email"
                value={settings.websiteEmail}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Phone
              </label>

              <input
                id="phone"
                name="phone"
                type="text"
                value={settings.phone}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Currency */}
            <div>
              <label
                htmlFor="currency"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Currency
              </label>

              <select
                id="currency"
                name="currency"
                value={settings.currency}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="INR">INR - Indian Rupee</option>
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="GBP">GBP - British Pound</option>
              </select>
            </div>

            {/* Timezone */}
            <div className="md:col-span-2">
              <label
                htmlFor="timezone"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Time Zone
              </label>

              <select
                id="timezone"
                name="timezone"
                value={settings.timezone}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="Asia/Kolkata">
                  Asia/Kolkata (India Standard Time)
                </option>
                <option value="UTC">UTC</option>
                <option value="America/New_York">America/New_York</option>
                <option value="Europe/London">Europe/London</option>
              </select>
            </div>
          </div>
        </section>

        {/* Booking Settings */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
              <FaCalendarAlt />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Booking Settings
              </h2>

              <p className="text-sm text-gray-500">
                Configure booking availability and cancellation options.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Booking Status */}
            <div>
              <label
                htmlFor="bookingStatus"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Booking Status
              </label>

              <select
                id="bookingStatus"
                name="bookingStatus"
                value={settings.bookingStatus}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="Enabled">Enabled</option>
                <option value="Disabled">Disabled</option>
              </select>
            </div>

            {/* Cancellation Policy */}
            <div>
              <label
                htmlFor="cancellationPolicy"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Cancellation Policy
              </label>

              <select
                id="cancellationPolicy"
                name="cancellationPolicy"
                value={settings.cancellationPolicy}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="Flexible">Flexible</option>
                <option value="Moderate">Moderate</option>
                <option value="Strict">Strict</option>
              </select>
            </div>

            {/* Minimum Booking Days */}
            <div>
              <label
                htmlFor="minBookingDays"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Minimum Booking Days
              </label>

              <input
                id="minBookingDays"
                name="minBookingDays"
                type="number"
                min="1"
                value={settings.minBookingDays}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Maximum Booking Days */}
            <div>
              <label
                htmlFor="maxBookingDays"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Maximum Booking Days
              </label>

              <input
                id="maxBookingDays"
                name="maxBookingDays"
                type="number"
                min="1"
                value={settings.maxBookingDays}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-50 text-yellow-600">
              <FaBell />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Notification Settings
              </h2>

              <p className="text-sm text-gray-500">
                Choose which notifications should be enabled.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Email Notifications */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 p-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Email Notifications
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Receive general website notifications by email.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleToggle("emailNotifications")}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  settings.emailNotifications ? "bg-blue-600" : "bg-gray-300"
                }`}
                aria-label="Toggle email notifications"
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    settings.emailNotifications ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>

            {/* Booking Notifications */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 p-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Booking Notifications
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Receive notifications for new and updated bookings.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleToggle("bookingNotifications")}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  settings.bookingNotifications ? "bg-blue-600" : "bg-gray-300"
                }`}
                aria-label="Toggle booking notifications"
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    settings.bookingNotifications ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>

            {/* Review Notifications */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 p-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Review Notifications
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Receive notifications when customers submit reviews.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleToggle("reviewNotifications")}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  settings.reviewNotifications ? "bg-blue-600" : "bg-gray-300"
                }`}
                aria-label="Toggle review notifications"
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    settings.reviewNotifications ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Security Settings */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <FaShieldAlt />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900">Security</h2>

              <p className="text-sm text-gray-500">
                Manage administrator security settings.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {/* Admin Email */}
            <div>
              <label
                htmlFor="adminEmail"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Admin Email
              </label>

              <input
                id="adminEmail"
                name="adminEmail"
                type="email"
                value={settings.adminEmail}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Two-Factor Authentication */}
            <div className="flex flex-col gap-4 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-gray-500">
                  <FaLock />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    Two-Factor Authentication
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Add an extra layer of security to the admin account.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleToggle("twoFactorAuth")}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  settings.twoFactorAuth ? "bg-blue-600" : "bg-gray-300"
                }`}
                aria-label="Toggle two-factor authentication"
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    settings.twoFactorAuth ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>

            {/* Change Password */}
            <div className="flex flex-col gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Change Password
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Update the administrator account password.
                </p>
              </div>

              <button
                type="button"
                onClick={openPasswordModal}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Change Password
              </button>
            </div>
          </div>
        </section>

        {/* Save / Reset */}
        <div className="flex flex-col gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-end">
          {saved && (
            <div className="flex items-center justify-center gap-2 text-sm font-medium text-green-600">
              <FaCheck />
              Settings saved successfully.
            </div>
          )}

          {reset && (
            <div className="flex items-center justify-center gap-2 text-sm font-medium text-blue-600">
              <FaCheck />
              Settings reset successfully.
            </div>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <FaRedo />
            Reset
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <FaSave />
            Save Settings
          </button>
        </div>
      </form>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closePasswordModal();
            }
          }}
        >
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Change Password
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Update your administrator password.
                </p>
              </div>

              <button
                type="button"
                onClick={closePasswordModal}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close change password modal"
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Body */}
            <form
              onSubmit={handlePasswordSubmit}
              className="space-y-5 px-5 py-5 sm:px-6 sm:py-6"
            >
              {/* Success Message */}
              {passwordSuccess && (
                <div className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                  <FaCheck />
                  Password updated successfully.
                </div>
              )}

              {/* Error Message */}
              {passwordError && (
                <div className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {passwordError}
                </div>
              )}

              {/* Old Password */}
              <div>
                <label
                  htmlFor="oldPassword"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Old Password
                </label>

                <div className="relative">
                  <input
                    id="oldPassword"
                    name="oldPassword"
                    type={showPasswords.oldPassword ? "text" : "password"}
                    value={passwordData.oldPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter old password"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 pr-11 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility("oldPassword")}
                    className="absolute right-0 top-0 flex h-full w-11 items-center justify-center text-gray-400 hover:text-gray-600"
                    aria-label={
                      showPasswords.oldPassword
                        ? "Hide old password"
                        : "Show old password"
                    }
                  >
                    {showPasswords.oldPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label
                  htmlFor="newPassword"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  New Password
                </label>

                <div className="relative">
                  <input
                    id="newPassword"
                    name="newPassword"
                    type={showPasswords.newPassword ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter new password"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 pr-11 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility("newPassword")}
                    className="absolute right-0 top-0 flex h-full w-11 items-center justify-center text-gray-400 hover:text-gray-600"
                    aria-label={
                      showPasswords.newPassword
                        ? "Hide new password"
                        : "Show new password"
                    }
                  >
                    {showPasswords.newPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                <p className="mt-1.5 text-xs text-gray-500">
                  Minimum 8 characters.
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPasswords.confirmPassword ? "text" : "password"}
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    placeholder="Confirm new password"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 pr-11 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility("confirmPassword")}
                    className="absolute right-0 top-0 flex h-full w-11 items-center justify-center text-gray-400 hover:text-gray-600"
                    aria-label={
                      showPasswords.confirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showPasswords.confirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closePasswordModal}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSettings;
