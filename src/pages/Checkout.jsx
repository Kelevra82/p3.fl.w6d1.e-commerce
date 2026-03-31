import React from "react";

export const Checkout = () => {
  return (
    <>
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
          <h2 className="text-2xl font-serif text-stone-900 mb-6 text-center">
            Secure Checkout
          </h2>

          <form className="space-y-5">
            <div>
              <label className="block text-xs uppercase text-stone-500 mb-2">
                Cardholder Name
              </label>
              <input
                type="text"
                placeholder="Jane Doe"
                className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">
                Card Number
              </label>
              <input
                type="text"
                placeholder="0000 0000 0000 0000"
                className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
              />
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">
                  Expiration
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  placeholder="123"
                  className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-stone-900 text-white p-4 rounded-lg font-bold hover:bg-amber-800 shadow-lg"
            >
              Pay Now
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
