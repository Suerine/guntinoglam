import { useState } from "react";
import { ChevronDown, ChevronUp, Truck } from "lucide-react";

export default function ShippingInfoDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full border-b-2 border-gray-200 overflow-hidden bg-[#FFF7FF] shadow-sm">
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition"
      >
        <div className="flex items-center gap-3">

          <div>
            <h3 className="font-semibold text-gray-900" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
              Shipping, Returns & Exchanges
            </h3>
          </div>
        </div>

        {open ? (
          <ChevronUp className="text-gray-600" size={20} />
        ) : (
          <ChevronDown className="text-gray-600" size={20} />
        )}
      </button>

      {/* Dropdown Content */}
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 pb-5 text-sm leading-7 text-gray-700">
          <p>
            We ship to Europe, the USA, and Kenya.
          </p>

          <p className="mt-4">
            Shipping costs vary based on your location. Our team will communicate
            directly with you to confirm the available shipping options and total
            shipping cost before your order is finalised.
          </p>

          <p className="mt-4">
            Please provide your delivery address and preferred contact details so
            we can arrange the most suitable delivery for you.
          </p>
        </div>
      </div>
    </div>
  );
}