import React from "react";
import Dashboard from "./Dashboard";

function Home() {
  return (
  <>
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="text-white flex flex-col justify-center items-center text-center max-w-4xl leading-loose">
        <h1
          className="w-full  font-bold leading-tight text-[3.5rem] sm:text-[3rem] text-center md:text-[3rem] xl:text-[2.75rem] 
        2xl:text-[3.25rem] md:mt-5 p-0 xl:text-center  -mt-[2%] max-w-[81rem] 2xl:max-w-[81rem] leading-[1.3]"
          style={{
            wordSpacing: "1px",
            background:
              "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Revolutionize Sales & Customer Support with AI Powered Automation &
          Insights
        </h1>

        {/*  */}

        <h4
            className="w-full leading-tight text-[1.5rem]  sm:text-[1.5rem] text-center md:text-[1.5rem] 
            xl:text-[1.375rem] 2xl:text-[1.5rem] md:mt-5 p-0 xl:text-center font-bold 
            mt-[2%] max-w-[60rem] 2xl:max-w-[60rem]"
            style={{
              wordSpacing: "1px",
              background: "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Gain Deep Understanding from Conversations in 250+ Languages to Drive Revenue, Speed Up Sales, and Build Trust
          </h4>

          <button class="text-lg font-normal  xl:text-sm 2xl:text-lg font-bold mt-[5rem] xl:mt-[2.5rem] 2xl:mt-[3rem]  duration-700 text-[#e46e26] hover:text-[#EDC0C0] rounded-sm" ><a href="/contact">Schedule now for a free demo &nbsp;&nbsp;&gt;</a></button>
      </div>
    </div>
      <Dashboard/>
      </>
  );
}

export default Home;
