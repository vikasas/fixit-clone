import React from "react";

function Whyfixit() {
  const data = [
    {
      title: "No Code Virtual Trainer",
      description:
        "Empower your team with an intelligent, real-time virtual trainer that delivers instant, effective guidance—no coding required.",
      iconPath:
        "M19.17 12l-4.58-4.59L16 6l6 6-3.59 3.59L17 14.17 19.17 12zM1.39 4.22l4.19 4.19L2 12l6 6 1.41-1.41L4.83 12 7 9.83l12.78 12.78 1.41-1.41L2.81 2.81 1.39 4.22z",
    },
    {
      title: "Revenue Optimization",
      description:
        "Boost sales growth and maximize revenue potential with AI-driven insights tailored to enhance every customer interaction.",
        iconPath:""
    },
    {
      title: "Process & Risk Monitoring",
      description:
        "Mitigate risks and ensure operational adherence with automated monitoring that aligns every call to your standards.",
      iconPath:
        "M20 3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM10 17H5v-2h5v2zm0-4H5v-2h5v2zm0-4H5V7h5v2zm4.82 6L12 12.16l1.41-1.41 1.41 1.42L17.99 9l1.42 1.42L14.82 15z",
    },
    {
      title: "Streamlined Training & Onboarding",
      description:
        "Accelerate onboarding and knowledge transfer with real-time, in-call guidance that equips agents for success from day one.",
      iconPath:
        "M15.5 13.5c0 2-2.5 3.5-2.5 5h-2c0-1.5-2.5-3-2.5-5 0-1.93 1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5zm-2.5 6h-2V21h2v-1.5zm6-6.5c0 1.68-.59 3.21-1.58 4.42l1.42 1.42a8.978 8.978 0 00-1-12.68l-1.42 1.42A6.993 6.993 0 0119 13zm-3-8l-4-4v3a9 9 0 00-9 9c0 2.23.82 4.27 2.16 5.84l1.42-1.42A6.938 6.938 0 015 13c0-3.86 3.14-7 7-7v3l4-4z",
    },
  ];

  return (
    <div className="w-full flex justify-center">
      <div className="w-3/4 flex flex-col justify-center items-center">
      <div
        className="text-[2.5rem] max-sm:text-3xl mb-[3rem] max-sm:mb-5 font-bold text-white text-center"
        style={{
          wordSpacing: "1px",
          background:
            "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%) text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Why Choose Fixit
      </div>

      <div className="mb-12 lg:mb-0 max-sm:mb-0 md:grid bg-new-color md:grid-cols-2 lg:grid-cols-2 xl:max-w-[1000px]">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col sm:min-h-[380px] xl:min-h-[300px] items-start p-8 relative border-solid bg-opacity-10 border-[0.5px] border-[rgb(255,255,255,0.2)] 
            transition-all duration-300 hover:bg-gray-900 rounded-tr-lg"
          >
            {item.iconPath && (
              <div className="text-white items-center gap-6 flex relative self-stretch w-full flex-auto">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 24 24"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ color: "rgb(132, 168, 177)", fontSize: "35px" }}
                >
                  <path fill="none" d="M0 0h24v24H0z"></path>
                  <path d={item.iconPath}></path>
                </svg>
              </div>
            )}
            <div className="flex-col mt-3 mb-4 items-start flex relative w-full flex-auto">
              <p className="text-white mt-4 text-2xl font-bold">{item.title}</p>
            </div>
            <div className="text-neutral-400 mt-4 xl:text-lg">
              {item.description}
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}

export default Whyfixit;
