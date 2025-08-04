import { useState } from "react";

function Calculator() {
  const [hours, setHours] = useState(500);
  const [rate, setRate] = useState(20);

  const manualCost = hours * rate;
  const aiCost = manualCost * 0.42; 
  const savings = manualCost - aiCost;
  const roi = ((savings / aiCost) * 100).toFixed(0);
  const salesIncrease = "10-12%";

  return (
    <div className="w-full h-auto">
    <div>
      <p className="font-bold text-3xl sm:text-4xl text-center md:text-5xl text-white" style={{"word-spacing": "1px", "background": "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%) text", "-webkit-text-fill-color": "transparent"}}>ROI Calculator</p>
    </div>
    <div className="flex flex-col mt-8 md:flex-row items-center justify-center gap-6 bg-black text-white p-6 rounded-lg">
      {/* Left Section - Inputs */}
      <div className="bg-[#0e0e0f] p-6 rounded-lg h-[440px] w-full sm:w-full md:w-1/2 lg:w-1/4">
        <label className="block text-gray-400 mb-2">Your Industry</label>
        <select className="w-full p-2 rounded bg-[#1c1c1e] text-white">
          <option>Real Estate</option>
          <option>Finance</option>
          <option>Healthcare</option>
        </select>

        <div className="mt-4">
          <label className="block text-gray-400">Expected #Audited Hours per Month</label>
          <p className="text-[blue-400]">{hours} hrs</p>
          <input
            type="range"
            min="100"
            max="1000"
            step="50"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-full cursor-pointer h-1 "
          />
        </div>

        <div className="mt-4">
          <label className="block text-gray-400">Hourly Billing Rate</label>
          <p className="text-blue-400">${rate}</p>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full cursor-pointer h-1"
          />
        </div>

        <button className="w-full bg-white text-black py-2 mt-4 rounded-lg font-semibold">
          Calculate
        </button>
      </div>

      <div className="bg-[#0e0e0f] p-6 rounded-lg w-full sm:w-full md:w-1/2 lg:w-2/6">
        <div className="flex justify-between mb-4">
          <div className="bg-[#0e0e0f] border border-[1px_solid_gray] p-4 rounded w-1/2 mr-2 text-center">
            <p className="text-gray-400">Manual Cost</p>
            <p className="text-xl font-bold">${manualCost}</p>
          </div>
          <div className="bg-white p-4 rounded w-1/2 text-center">
            <p className="text-black">FixIt AI's Cost</p>
            <p className="text-xl text-[#210000] font-bold">${aiCost.toFixed(0)}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded text-center">
          <p className="text-black">Return on Investment</p>
          <p className="text-2xl font-bold text-green-400">{roi}%</p>
          <p className="text-black">${savings.toFixed(0)} Monthly Savings</p>
        </div>

        <div className="flex justify-between mt-4">
          <div className="bg-white p-4 rounded w-1/2 mr-2 text-center">
            <p className="text-black">Feedback</p>
            <p className="text-xl text-[#210000] font-bold">8X</p>
            <p className="text-black">More Feedback</p>
          </div>
          <div className="bg-white p-4 rounded w-1/2 text-center">
            <p className="text-black">Sales</p>
            <p className="text-xl text-[#210000] font-bold">{salesIncrease}</p>
            <p className="text-black">Increase in Sales</p>
          </div>
        </div>

        <button className="w-full bg-[#0891b2] py-2 mt-4 rounded-lg font-semibold">
          Schedule A Meeting Now
        </button>
      </div>
    </div>
  
  </div>
  );
}

export default Calculator;
