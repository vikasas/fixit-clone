import React from "react";

function Solutions() {
  const stats = [
    {
      text: "50,000+ hours of conversations analyzed",
    },
    {
      text: "10 AI research scientists",
    },
    {
      text: "20+] customers",
    },
    {
      text: "80% reduction in cost",
    },
    {
      text: "5X more feedback",
    },
    {
      text: "4+ Industries",
    },
  ];

  const features = [
    {
      widthClass: "w-full h-[50vh] md:w-[600px] space-y-10",
      title: "Sales Optimization",
      subtitle: "Next Best Action & Lead Nurturing",
      content: `AI-driven recommendations that guide sales reps to the most effective actions for closing deals faster.
  Intelligent insights to prioritize leads, manage follow-ups, and enhance conversions.`,
    },
    {
      widthClass: "w-full md:w-[400px] space-y-5",
      title: "Risk Insights",
      subtitle: "Risk Identification & Market Trends",
      content:
        "Gain deep insights into market trends and risk factors to realign business objectives and maximize opportunities.",
    },
    {
      widthClass: "w-full h-[60vh] md:w-[300px] space-y-10",
      title: "Conversation Intelligence",
      subtitle: "Chat with Transcript & Call Level Insights",
      content:
        "Access AI-led transcripts with real-time coaching and advanced analytics to uncover key facts, successes, and areas for improvement.",
    },
    {
      widthClass: "w-full md:w-[700px] space-y-8",
      title: "Sales Coaching",
      subtitle: "AI-Driven Virtual Trainer",
      content:
        "Empower sales reps with real-time coaching and solution insights to boost performance on every call. Monitor key performance metrics to adjust top priorities and address improvement areas.",
    },
  ];
  const testimonials = [
    {
      name: "Siddhartha Sudhir",
      designation: "Founder",
      company: "Kognics",
      testimonial:
        "The accuracy of their analysis and the precision of their recommendations are unparalleled. Thanks to their insights, our clients have been able to identify the bottlenecks and train agents with targeted trainings.",
      logo: "https://your-logo-url.com/kognics.png",
    },
    {
      name: "Girish Mathrubootham",
      designation: "Founder",
      company: "Freshdesk",
      testimonial:
        "I haven't enjoyed working with an API this much in a long time, and FixitAI made that possible for me. On top of that, it’s incredibly budget-friendly and cost-effective!",
      logo: "https://your-logo-url.com/freshdesk.png",
    },
    {
      name: "Rajat Tiwari",
      designation: "Sales VP",
      company: "UpGrad",
      testimonial:
        "Implementing Fixit’s call auditing system has been a wise investment for our clients. Their technology not only helped us optimize our sales processes but also unearthed areas where we were overspending.",
      logo: "https://your-logo-url.com/upgrad.png",
    },
    {
      name: "Sameer Agarwal",
      designation: "Founder",
      company: "Clapingo",
      testimonial:
        "FixitAI showed me less than 200ms latency today. That's the fastest text-to-speech I’ve ever seen. And, our customers would be more than satisfied with the conversation quality.",
      logo: "https://your-logo-url.com/clapingo.png",
    },
    {
      name: "Arnab Dey",
      designation: "Lead - Product & Growth",
      company: "Dezerv",
      testimonial:
        "FixitAI showed me less than 200ms latency today. That's the fastest text-to-speech I’ve ever seen. And, our customers would be more than satisfied with the conversation quality.",
      logo: "https://your-logo-url.com/dezerv.png",
    },
  ];

  const additionalTestimonials = [
    {
      name: "Kartik Brahmakal",
      designation: "Business Development Manager",
      company: "Hubspot",
      testimonial:
        "The API from FixitAI has been a wonderful addition to our team, the platform's ability to quickly and accurately transcribe product and company names is truly commendable.",
      logo: "https://your-logo-url.com/hubspot.png",
    },
    {
      name: "Ashwin Damera",
      designation: "Co-Founder",
      company: "Emeritus",
      testimonial:
        "As we've begun to roll out FixitAI to our customers, we've noticed the platform's distinct ability to quickly and accurately transcribe product and company names.",
      logo: "https://your-logo-url.com/emeritus.png",
    },
    {
      name: "Mike McCarron",
      designation: "VP - Sales & Strategic Alliances",
      company: "Gladly",
      testimonial:
        "We really appreciate FixitAI's speed and accuracy, and our tech teams value the fact that the platform doesn't depend on the same open-source resources as other vendors, which helps lower the total cost.",
      logo: "https://your-logo-url.com/gladly.png",
    },
    {
      name: "Animesh Gupta",
      designation: "Founder",
      company: "Daakia",
      testimonial:
        "IT teams love FixitAI's speed and accuracy, while tech teams appreciate how the platform doesn’t use the same open-source space that other vendors do, which helps with the total cost of ownership.",
      logo: "https://your-logo-url.com/daakia.png",
    },
    {
      name: "Rohit Taneja",
      designation: "Founder",
      company: "Sensibot",
      testimonial:
        "Highly Recommended! I have not had such a nice experience working with somebody's API in so long. And FixitAI did that. And then I also realized that it's also cheap as hell.",
      logo: "https://your-logo-url.com/sensibot.png",
    },
  ];

  return (
    <div className="min-h-screen">
      <div>
        {/* first{} */}
        <div className="flex justify-center items-center p-16">
          <div className="w-6/12">
            <p className="w-full leading-tight text-[45px] md:text-[50px] text-center md:text-start xl:text-[40px] 2xl:text-[50px] md:mt-0  p-0 xl:text-start font-proximaBold bg-clip-text text-gray-700">
              AI Powered Sales that Deliver
            </p>
            <p className="w-full leading-tight text-[30px] sm:text-[30px] md:max-w-[400px] xl:max-w-full text-center md:text-start md:text-[30px] xl:text-[35px] md:mt-4  p-0 xl:text-start font-proximaBold  bg-clip-text text-gray-700">
              Empower your team with Real time insights to hit every sales
              target.
            </p>
            <div
              style={{
                "background-image":
                  "linear-gradient(120deg, rgb(161, 196, 253) 0%, rgb(194, 233, 251) 100%)",
                " padding": "4px",
                "border-radius": " 12px",
                display: "inline-block;",
              }}
              className="p-1 w-fit mt-10"
            >
              <button className="relative w-fit rounded-lg bg-black p-3 sm:w-[250px] text-lg font-semibold text-[#0891b2] hover:text-gray-300 transition-all duration-300 ease-in-out">
                See Fix-it in Action 
              </button>
            </div>
          </div>
          <div className="w-4/12 bg-black rounded-full  shadow-[0px_0px_20px_10px_#0d1117] p-5">
            <img
            loading="lazy"
              src="https://www.fix-it.ai/assets/videos/bubbles-anim.gif"
              alt=""
            />
          </div>
        </div>

        {/* second */}
        <div className="flex justify-center items-center ">
          <div className=" py-4 flex flex-row w-10/12 shadow-[inset_0px_0px_20px_10px_] rounded-lg">
            <marquee gradient={false} speed={1000} direction="left">
              <div className="text-[#71809c] font-bold space-x-5 text-2xl px-8 flex flex-row ">
                {stats.map((val, index) => (
                  <p>{val.text} |</p>
                ))}
              </div>
            </marquee>
          </div>
        </div>

        {/* Third */}

        <div>
          <section className="bg-black py-10 px-4 mt-10">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-center text-3xl text-white font-bold mb-8">
                What Makes Fixit Special
              </h2>
              <div className="flex flex-wrap justify-center gap-4">
                {features.map((feature, index) => (
                  <FeatureCard key={index} {...feature} />
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Fourth */}
       


                {/* fifth */}

                <div>
                <div className="overflow-hidden mt-20 bg-black py-10">
        <h3 className="text-5xl text-gray-200 text-center font-semibold text-center"style={{
            wordSpacing: "1px",
            background:
              "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>Trusted by startups and enterprises</h3>
        <p className="text-sm font-semibold mt-3 text-gray-500 text-center"> Discover the power of our product through real stories</p>
      {/* First Row */}
      <div className="relative w-full mt-10 group">
        <div className="flex gap-6 animate-marquee group-hover:[ animation-play-state:paused]">
          {[...testimonials, ...testimonials].map((item, index) => (
            <div
              key={index}
              className="bg-black  text-white p-6 rounded-lg border border-gray-700 w-[400px] flex-shrink-0 hover:border-white cursor-pointer"
            >
              <p className="text-md font-semibold whitespace-normal">{item.testimonial}</p>
              <div className="border-t border-gray-600 my-4"></div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-400">
                    {item.designation}, {item.company}
                  </p>
                </div>
                <img
                  src={item.logo}
                  alt={item.company}
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Second Row */}
      <div className="relative w-full mt-10 group">
        <div className="flex gap-6 animate-marquee group-hover:[animation-play-state:paused]">
          {[...additionalTestimonials, ...additionalTestimonials].map((item, index) => (
            <div
              key={index}
              className="bg-black  text-white p-6 rounded-lg border border-gray-700 w-[400px] flex-shrink-0 hover:border-white cursor-pointer"
            >
              <p className="text-md font-semibold whitespace-normal">{item.testimonial}</p>
              <div className="border-t border-gray-600 my-4"></div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-400">
                    {item.designation}, {item.company}
                  </p>
                </div>
                <img
                  src={item.logo}
                  alt={item.company}
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
                </div>


                {/* sixth */}

                <div>
          <section className="bg-black py-10 px-4 my-10">
            <div className="max-w-3xl mx-auto text-center">
              {/* Title */}
              <h2 className="text-4xl font-bold text-white mb-4">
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
        </div>


      </div>
    </div>
  );
}

export default Solutions;
const FeatureCard = ({ widthClass, title, subtitle, content }) => {
  return (
    <div
      className={`${widthClass} bg-transparent shadow-[0px_0px_2px_white] hover:-translate-y-2 transition duration-150 text-white p-6 rounded-lg `}
    >
      <h3
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%)",
        }}
        className="text-3xl font-bold mb-2 text-center bg-clip-text text-transparent "
      >
        {title}
      </h3>
      <h4 className="text-md font-semibold text-gray-400 mb-4">{subtitle}</h4>
      <p className="text-sm text-gray-300">{content}</p>
    </div>
  );
};
