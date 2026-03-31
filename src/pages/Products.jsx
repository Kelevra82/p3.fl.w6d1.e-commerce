import React from "react";

export const Products = () => {
  return (
    <>
      <div className="max-w-7xl mx-auto px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-stone-200 shadow rounded-lg p-4">
            <img
              src="headphones.jpg"
              alt="Wireless Headphones"
              className="rounded-lg mb-4 w-full h-80 object-cover"
            />
            <h2 className="text-xl font-bold mb-1">Wireless Headphones</h2>
            <p className="text-gray-600 mb-2">
              High‑quality sound with noise cancellation.
            </p>
            <p className="text-blue-700 font-semibold mb-4">$129.99</p>
            <button className="w-full bg-stone-900 text-white py-2 rounded-lg shadow-md hover:bg-amber-800">
              Add to Cart
            </button>
          </div>

          <div className="bg-stone-200 shadow rounded-lg p-4">
            <img
              src="smartwatch.jpg"
              alt="Smartwatch"
              className="rounded-md mb-4 w-full h-80 object-cover "
            />
            <h2 className="text-xl font-bold mb-1">Smartwatch</h2>
            <p className="text-gray-600 mb-2">
              Track fitness, sleep, and notifications.
            </p>
            <p className="text-blue-700 font-semibold mb-4">$89.99</p>
            <button className="w-full bg-stone-900 text-white py-2 rounded-lg shadow-md hover:bg-amber-800">
              Add to Cart
            </button>
          </div>

          <div className="bg-stone-200 shadow rounded-lg p-4">
            <img
              src="btspeaker.jpg"
              alt="Bluetooth Speaker"
              className="rounded-md mb-4 w-full h-80 object-cover"
            />
            <h2 className="text-xl font-bold mb-1">Bluetooth Speaker</h2>
            <p className="text-gray-600 mb-2">
              Portable speaker with deep bass.
            </p>
            <p className="text-blue-700 font-semibold mb-4">$59.99</p>
            <button className="w-full bg-stone-900 text-white py-2 rounded-lg shadow-md hover:bg-amber-800">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
