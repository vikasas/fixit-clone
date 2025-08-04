import React from "react";
import { Link } from "react-router-dom";

function Blogs() {
  const data = [
    {
      id: 1,
      title: "India's insurance landscape, a concerning trend is emerging",
      description:
        "India's insurance landscape, a concerning trend is emerging—misselling and a pervasive lack of transparency. Let's understand this issue and...",
      image:
        "https://www.fix-it.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FBlog4.23ee05e3.jpg&w=1920&q=75",
        toaddress : "/ind"
    },
    {
      id: 2,
      title: "How AI is revolutionising the call auditing industry",
      description:
        "In recent years, Artificial Intelligence (AI) has been revolutionizing the way businesses operate, and the sales call auditing industry is n...",
      image:
        "https://www.fix-it.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FBlog1.a9e1543d.jpg&w=1920&q=75",
        toaddress : "/ai"
    },
    {
      id: 3,
      title: "How AI-powered sales & training automation is transforming",
      description:
        "Sales calling and coaching is an essential part of any successful sales team. With the help of artificial intelligence (AI), sales team...",
      image:
        "https://www.fix-it.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FBlog2.7c97bc2b.png&w=1920&q=75",
        toaddress : "/aitrain"
    },
  ];

  return (
    <>
    <div className=" flex flex-col justify-center items-center">
      <div className="w-7/12">
        <h1
          class="font-bold text-2xl text-white max-sm:text-2xl"
          style={{
            "word-spacing": "1px",
            background:
              "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%) text",
            "-webkit-text-fill-color": "transparent",
          }}
        >
          The FiXit Way
        </h1>
        <h3 class="font-bold text-lg text-white max-sm:text-xl">
          We empower sales professionals aiming to optimize every interaction
          and enhance performance with real-time AI driven insights
        </h3>
      </div>
      <div className="sm:w-[85%] w-full bg-transparent flex flex-col gap-8 max-w-7xl justify-center items-center">
        <div
          className="p-0 flex-initial bg-black shadow-[2px_2px_7px_2px_#0000000b] rounded-3xl overflow-hidden mb-10 max-sm:mb-5 
                    cursor-pointer min-w-[3.5%] max-sm:w-[90%] max-lg:w-[50%] lg:w-[80%] md:my-4 "
        >
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {data.map((val, index) => (
              <div className="ml-[5%] h-[100%]  transition-all duration-200  scale-100 hover:scale-105">
                <div className="flex  flex-col h-[210px] w-full overflow-hidden relative">
                  <img
                    className=" rounded-[20px_20px_0_0] object-cover scale-105 h-[210px] w-full grayscale brightness-90  hover:brightness-100 hover:grayscale-0 transition-all duration-300"
                    src={val.image}
                    alt=""
                  />
                </div>
                <div className="flex justify-center items-center text-white p-2 max-h-[10rem] ">
                  <h1 class=" text-xl text-center font-semibold  ">
                    {val.title}...
                  </h1>
                </div>

                <div class="p-4 py-6 h-[10rem] overflow-hidden">
                  <p class="text-md text-start text-white">
                    {val.description}...
                  </p>
                </div>
                <Link to={val.toaddress}>
                <button className="text-[#1ea2d8] text-lg font-thin">
                  Read More
                </button>
                  
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    </>
  );
}

export default Blogs;
