const Brandtw = () => {
   const data = [
        {
          "name": "HubSpot",
          "image": "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2Fhubspot.png&w=384&q=75"
        },
        {
          "name": "Shopify",
          "image": "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2Fshopify.png&w=384&q=75"
        },
        {
          "name": "Gladly",
          "image": "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2Fgladly.png&w=384&q=75"
        },
        {
          "name": "Zoho",
          "image": "https://www.fix-it.ai/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fnetomi%2Fimage%2Fupload%2Fc_scale%2Cw_248%2Ch_89%2Cdpr_1.25%2Ff_auto%2Cq_auto%2Fv1660837809%2Fzoho-logo.png%3F_i%3DAA&w=384&q=75"
        },
        {
          "name": "Sprinklr",
          "image": "https://www.fix-it.ai/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fnetomi%2Fimage%2Fupload%2Fc_scale%2Cw_248%2Ch_119%2Cdpr_1.25%2Ff_auto%2Cq_auto%2Fv1660837917%2Fsprinklr-logo.png%3F_i%3DAA&w=384&q=75"
        },
        {
          "name": "Zendesk",
          "image": "https://www.fix-it.ai/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fnetomi%2Fimage%2Fupload%2Fc_scale%2Cw_180%2Ch_129%2Cdpr_1.25%2Ff_auto%2Cq_auto%2Fv1660838051%2Fzendesk-logo.png%3F_i%3DAA&w=384&q=75"
        },
        {
          "name": "Freshdesk",
          "image": "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2Ffreshdesk.png&w=384&q=75"
        },
        {
          "name": "Salesforce",
          "image": "https://www.fix-it.ai/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fnetomi%2Fimage%2Fupload%2Fc_scale%2Cw_248%2Ch_139%2Cdpr_1.25%2Fe_grayscale%2Ff_auto%2Cq_auto%2Fv1660837689%2Fsalesforce-logo.png%3F_i%3DAA&w=384&q=75"
        }
      ]
      
    return(
            <div className="w-full bg-gray-950 opacity-2 flex justify-center">
              <div className="w-3/4 p-10">
                <div className="overflow-hidden relative">
                    <h3  className="text-center  font-semibold text-4xl"
                     style={{
                        wordSpacing: "1px",
                        background:
                          "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}>FiXit Integrates Seamlessly Across Platforms
                    </h3>
                    <p className="text-center text-lg text-blue-300 mt-4">Integrate with CRM, Order Management, Ticketing, and agent desk systems to deliver highly personalized and contextualized customer interactions </p>
                  <marquee className="w-full" direction="left" scrollamount="10">
                    <div className="inline-flex items-center mt-4 gap-6">
                      {data.map((brand, index) => (
                        <div key={index} className="flex items-center gap-2 px-4 py-4">
                          <img src={brand.image} alt={brand.name} className="h-16 w-auto object-contain filter grayscale hover:grayscale-0 transition duration-300" />
                          <span className="text-2xl text-transparent font-semibold">{brand.name}</span>
                        </div>
                      ))}
                    </div>
                  </marquee>
                </div>
              </div>
            </div>
          );
}
export default Brandtw;