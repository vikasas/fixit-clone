import React from "react";

const Trusted = () => {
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
  );
};

export default Trusted;
