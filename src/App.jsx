import React, { useState } from "react";

const App = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <h2 className="text-3xl font-bold mb-6 capitalize">custom modal popup</h2>
      <div>
        <button
          className="px-6 py-2 bg-blue-600 hover:blue-700 transition-colors rounded-lg font-semibold shadow-lg capitalize cursor-pointer"
          onClick={() => setShowModal(!showModal)}
        >
          open modal
        </button>
        {showModal && (
          // overlay backdrop
          <div className="fixed inset-0 z-50 flex item-center justify-center bg-black/60 ">
            {/* modal containter */}
            <div className="bg-white text-gray-800 w-full max-w-md rounded-xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-200">
              {/* close button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-2xl leading-none cursor-pointer"
              >
                &times;
              </button>
              {/* header */}
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold capitalize">hello world</h2>
              </div>
              {/* body */}
              <div className="px-6 py-8">
                <p className="text-gray-600">This is the modal body</p>
              </div>
              {/* footer */}
              <div className="px-6 py-4 bg-gray-50 flex justify-end">
                <h2 className="text-sm font-medium uppercase tracking-wider text-gray-400">
                  footer
                </h2>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default App;
