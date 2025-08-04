import React, { useEffect, useState } from "react";
import Dashboardimage from "../Assets/home_screen_analytics.png";

function Dashboard() {
  const [rotation, setRotation] = useState(-90);

  useEffect(() => {
    const handleScroll = () => {
      const image = document.getElementById("image");
      if (!image) return;

      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;

      // Rotation and translation values based on scroll
      let rotateValue = Math.max(0, 90 - (scrollPosition / windowHeight) * 180);
      // let translateValue = Math.max(0, 100 - (scrollPosition / windowHeight) * 200);
      console.log(rotateValue);
      
      image.style.transform = ` rotateX(${rotateValue}deg)`;
    };

    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
       <div className="h-screen p-10 flex justify-center items-center">
        <img
          id="image"
          className="w-8/12 border border-gray-300 rounded-2xl shadow-lg"
          style={{
            transform: "rotateX(90deg)", // Starts behind
            transformOrigin: "bottom",
          }}
          src={Dashboardimage}
          alt="Dashboard"
        />
      </div>
      {/*  */}
      <div className="flex flex-row justify-center items-center">

      
      <div className="max-w-[58rem]">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 mb-12 ">
          <div class="rounded-lg p-6 bg-transparent ">
            <h3
              class="text-gray-400 w-full leading-tight text-[1.5rem] font-bold"
              style={{"word-spacing": "1px", "background": "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%) text","-webkit-text-fill-color": "transparent"}}
            >
              Analyze
            </h3>
            <p class=" font-semibold text-gray-400 text-lg max-md:text-sm">
              Dive deep into customer conversations to identify key challenges
              and insights.
            </p>
          </div>
          <div class="rounded-lg p-6   bg-transparent">
            <h3
              class="text-gray-400 w-full leading-tight text-[1.5rem] font-bold"
              style={{"word-spacing": "1px", "background": "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%) text", "-webkit-text-fill-color": "transparent"}}
            >
              Optimize
            </h3>
            <p class="  text-gray-400 font-semibold text-lg max-md:text-sm">
              Leverage data-driven insights to make smarter, informed decisions.
            </p>
          </div>
          <div class="rounded-lg p-6  bg-transparent">
            <h3
              class="text-gray-400 w-full leading-tight text-[1.5rem] font-bold"
              style={{"word-spacing": "1px", "background": "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%) text","-webkit-text-fill-color": "transparent"}}
            >
              Guide
            </h3>
            <p class=" font-semibold text-gray-400 text-lg max-md:text-sm">
              Provide real-time nudges to sales reps, ensuring seamless and
              customer-centric interactions.
            </p>
          </div>
          <div class="rounded-lg p-6  bg-transparent">
            <h3
              class="text-gray-400 w-full leading-tight text-[1.5rem] font-bold"
              style={{"word-spacing": "1px", "background": "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%) text", "-webkit-text-fill-color": "transparent"}}
            >
              Automate
            </h3>
            <p class="font-semibold text-gray-400 text-lg max-md:text-sm">
              Streamline processes with powerful automation, freeing your team
              to focus on delivering exceptional customer experiences.
            </p>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default Dashboard;
