
export default function HelpfulInformation() {
  return (
    
        <div>
          <div
            className="
            mt-8

            rounded-2xl

            border
            border-purple-200

            bg-purple-50

            p-6
          "
          >
            <h3
              className="
              text-lg
              font-semibold

              text-slate-900
            "
            >
              Helpful Information
            </h3>

            <ul
              className="
              mt-4

              list-disc

              space-y-2

              pl-5

              text-sm
              leading-6

              text-slate-600
            "
            >
              <li>Special requests are subject to hotel availability.</li>

              <li>
                Early check-in and late check-out may require additional
                charges.
              </li>

              <li>
                Airport pickup timing should be confirmed at least 24 hours
                before arrival.
              </li>

              <li>
                We'll share your requests with the hotel after your booking is
                confirmed.
              </li>
            </ul>
          </div>

          {/* ======================================
            Important Notice
        ======================================= */}

          <div
            className="
            mt-6

            rounded-2xl

            border
            border-amber-200

            bg-amber-50

            p-5
          "
          >
            <p
              className="
              text-sm
              leading-7

              text-amber-800
            "
            >
              <span className="font-semibold">Important:</span> Submitting a
              special request does not guarantee that it can be fulfilled. The
              hotel will try its best to accommodate your request based on
              availability during check-in.
            </p>
          </div>
        </div>
  );
}