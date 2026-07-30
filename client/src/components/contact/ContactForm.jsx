/* ==========================================================
   ContactForm.jsx

   Purpose:
   --------
   Displays the Contact Us form.

   Features:
   ---------
   • Dynamic form fields
   • Responsive layout
   • Modern UI
   • Ready for React Hook Form
   • Ready for backend integration

   Data Source:
   ------------
   src/data/contact.js

   Future Enhancements:
   --------------------
   • React Hook Form
   • Validation
   • Email API
   • Loading Spinner
   • Success Message

========================================================== */

import { FaPaperPlane } from "react-icons/fa6";
import { contactFormFields } from "@/data/contact";

export default function ContactForm() {
  return (
    <section
      className="
        rounded-3xl

        border
        border-slate-200

        bg-white

        p-6
        md:p-8

        shadow-sm
      "
    >
      {/* ======================================
          Section Heading
      ======================================= */}

      <div>
        <h2
          className="
            text-2xl
            font-bold

            text-slate-900
          "
        >
          Send Us a Message
        </h2>

        <p
          className="
            mt-2

            text-slate-600
          "
        >
          Fill out the form below and our team will get back to you as soon as
          possible.
        </p>
      </div>

      {/* ======================================
          Contact Form
      ======================================= */}

      <form onSubmit={(e) => e.preventDefault()} className="mt-8">
        <div
          className="
            grid
            gap-6

            md:grid-cols-2
          "
        >
          {contactFormFields.map((field) => (
            <div
              key={field.id}
              className={field.type === "textarea" ? "md:col-span-2" : ""}
            >
              {/* Label */}

              <label
                htmlFor={field.name}
                className="
                  mb-2
                  block

                  font-medium

                  text-slate-700
                "
              >
                {field.label}

                {field.required && <span className="ml-1 text-red-500">*</span>}
              </label>

              {/* Textarea */}

              {field.type === "textarea" ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  rows={6}
                  required={field.required}
                  placeholder={field.placeholder}
                  className="
                    w-full

                    rounded-xl

                    border
                    border-slate-300

                    px-4
                    py-3

                    outline-none

                    transition

                    focus:border-sky-500
                    focus:ring-4
                    focus:ring-sky-100
                  "
                />
              ) : (
                /* Input */

                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  placeholder={field.placeholder}
                  className="
                    w-full

                    rounded-xl

                    border
                    border-slate-300

                    px-4
                    py-3

                    outline-none

                    transition

                    focus:border-sky-500
                    focus:ring-4
                    focus:ring-sky-100
                  "
                />
              )}
            </div>
          ))}
        </div>

        {/* ======================================
            Submit Button
        ======================================= */}

        <div className="mt-8">
          <button
            type="submit"
            className="
              inline-flex
              items-center
              gap-3

              rounded-xl

              bg-sky-600

              px-8
              py-4

              font-semibold

              text-white

              transition
              duration-300

              hover:bg-sky-700
              hover:shadow-lg
            "
          >
            <FaPaperPlane />
            Send Message
          </button>
        </div>
      </form>
    </section>
  );
}
