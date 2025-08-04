import React from "react";

function Conversation() {
  return (
    <section className="bg-black text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{
            wordSpacing: "1px",
            background:
              "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
          Conversational Intelligence with FixitAI
        </h2>
        {/* Subheading */}
        <p className="text-gray-300 text-center mb-8 max-w-2xl mx-auto">
          Transforming communication through innovation. Uncover the ease of
          enhancing your interactions.
        </p>

        {/* Tabs */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
          <button className="bg-black px-20 py-3 rounded-xl border border-gray-800 text-white hover:bg-gray-700 transition">
            Audio Intelligence
          </button>
          <button className="bg-black px-20 py-3 border border-gray-800 rounded-lg text-white hover:border-white transition">
            Audio Bot
          </button>
          <button className="bg-black px-20 py-3 rounded-lg border border-gray-800 text-white hover:border-white transition">
            Chat Bot
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 ">
          {/* Left Panel */}
          <div className="bg-black p-6 rounded-lg border border-gray-800">
            {/* Call Center & Language Selection */}
            <div className="mb-4 flex items-center justify-between">
              <div>
                <label className="block text-gray-400 text-sm mb-1">
                  Call Center: Customer Support
                </label>
              </div>
              <div>
                <select className="bg-black text-white border border-gray-800 rounded px-8 py-2 text-sm">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>
            </div>

            {/* Audio Player Placeholder */}
            <div className="mb-4">
              <div className="bg-gray-800 rounded p-4 flex items-center justify-center">
                {/* Replace with an actual waveform or audio player */}
                <p className="text-gray-500 text-sm">[ Audio Waveform: 1:44 ]</p>
              </div>
            </div>

            {/* Analysis Options */}
            <div className="space-y-2">
              <button className="w-full bg-black text-white text-center px-6 py-3 rounded-full border border-gray-700 hover:bg-gray-700 transition">
                Summarization
              </button>
              <button className="w-full bg-black text-white text-center px-6 py-3 rounded-full border border-gray-700 hover:bg-gray-700 transition">
                Sentiment Analysis
              </button>
              <button className="w-full bg-black text-white text-center px-6 py-3 rounded-full border border-gray-700 hover:bg-gray-700 transition">
                Intent Detection
              </button>
              <button className="w-full bg-black text-white text-center px-6 py-3 rounded-full border border-gray-700 hover:bg-gray-700 transition">
                Topic Detection
              </button>
            </div>
          </div>

          {/* Right Panel */}
          <div className="bg-black p-6 rounded-lg border border-gray-800 flex flex-col justify-center items-center">
            <div className="w-full flex flex-col justify-center items-center text-center p-6">
              <h3 className="text-2xl font-semibold mb-4 leading-relaxed">
               <span className="text-gray-400 font-semibold">Amplify audio Insights.</span>  <span className="font-bold">Analyze</span> <br />
               <span className="text-gray-400 font-semibold">and</span> <span className="font-bold">unlock insights</span> <span className="text-gray-400 font-semibold">with</span> audio intelligence.
              </h3>
              <button className="border border-gray-500 text-gray-400 font-semibold px-16 py-3 rounded hover:bg-gray-800 transition">
                Start Analysis
              </button>
            </div>
          </div>

          
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-center">
          {/* Column 1 */}
          <div className="p-6 bg-black rounded-lg ">
            <h3 className="text-xl font-bold text-start text-green-400" style={{
            wordSpacing: "1px",
            background:
              "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>80% Lower Cost</h3>
            <p className="text-gray-400 font-semibold text-start mt-2">
              Experience cost efficiency without compromising on quality. Achieve your goals affordably.
            </p>
          </div>

          {/* Column 2 */}
          <div className="p-6 bg-black rounded-lg ">
            <h3 className="text-xl font-bold text-start text-green-400" style={{
            wordSpacing: "1px",
            background:
              "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>6X Reduction in Risk</h3>
            <p className="text-gray-400 font-semibold text-start mt-2">
              Improve decision-making with minimized risks.
            </p>
          </div>

          {/* Column 3 */}
          <div className="p-6 bg-black rounded-lg ">
            <h3 className="text-xl text-start font-bold text-green-400" style={{
            wordSpacing: "1px",
            background:
              "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>4X Increase in Feedback</h3>
            <p className="text-gray-400 mt-2 font-semibold text-start">
              Engage customers and gather actionable insights effectively.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Conversation;
