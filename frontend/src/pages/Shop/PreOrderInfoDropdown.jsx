import { useState } from "react";
import { ChevronDown, ChevronUp, Info } from "lucide-react";

export default function PreOrderInfoDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full border-b-2 border-gray-200 overflow-hidden bg-[#FFF7FF] shadow-sm">
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition"
      >
        <div className="flex items-center gap-3">
          {/* <div className="bg-pink-500 text-white p-2 rounded-full">
            <Info size={18} />
          </div> */}

          <div>
            <h3 className="font-semibold text-gray-900" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Pre-Order Information
            </h3>
            {/* <p className="text-sm text-gray-500 font-montserrat">
              Learn how to pre-order
            </p> */}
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
            Pre-order is available for all items, but especially for our <span className="font-semibold">Hido Iyo Dhaqan</span> collection.
          </p>
          <p className="mt-4">
            This collection features a wide range of colors including: <span className="font-medium">red, blue, orange, green, yellow, black, purple, pink</span> and more. You can choose your preferred color when placing a pre-order.
          </p>
          <p className="mt-4">
            To pre-order, simply use the <span className="font-semibold text-[#25D366]">Ask on WhatsApp</span> button below and let us know your desired color and any custom requests. Our team will guide you through the process!
          </p>
        </div>
      </div>
    </div>
  );
}
