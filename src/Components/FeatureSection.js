import React from "react";

const FeatureSection = () => {
  return (
    <section className="bg-black py-10 px-4 my-10">
      <div className="max-w-3xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-2xl font-semibold text-white mb-4">
          <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
            Got Any Questions?
          </span>
        </h2>

        {/* Input Box */}
        <div className="relative w-full">
          <input
            type="text"
            placeholder="I'm here for all your FixitAI questions!"
            className="w-full p-4 pr-12 rounded-lg bg-white text-gray-800 shadow-md focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          {/* Send Button (Inline SVG for arrow) */}
          <button
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-700 hover:text-teal-500"
            onClick={() => console.log("Send clicked")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5l6 6m0 0l-6 6m6-6H4.5"
              />
            </svg>
          </button>
        </div>

        {/* Subtext */}
        <p className="text-sm text-gray-400 mt-3">
          Let's talk FixitAI! Ask me anything
        </p>
      </div>
    </section>
  );
};

export default FeatureSection;
