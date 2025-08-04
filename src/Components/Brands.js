const Brands = () => {
    const data = [
       { name: "UpGrad", image: "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2Fupgrad-logo-final.png&w=640&q=75" },
       { name: "Clapingo", image: "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2Fclapingo.png&w=640&q=75" },
       { name: "AyVentures", image: "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2FAyVentures.png&w=640&q=75" },
       { name: "Sensibot", image: "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2FSensibot.png&w=640&q=75" },
       { name: "Emeritus", image: "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2FEmeritus.png&w=640&q=75" },
       { name: "Kognicst", image: "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2Fkognicst.png&w=640&q=75" },
       { name: "Daakia", image: "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2Fdaakia.png&w=640&q=75" },
       { name: "Pristyn", image: "https://www.fix-it.ai/_next/image?url=%2Fassets%2Fimages%2Fpng%2Fpristyn-removebg-preview.png&w=640&q=75" }
     ];
   
     return (
       <div className="w-full bg-black flex justify-center bg-gray-950">
         <div className="w-3/4 p-10 ">
           <div className="overflow-hidden relative ">
            <h3 className="text-center text-white font-semibold"> Trusted By Global Brands</h3>
             <marquee className="w-full" direction="left" scrollamount="10">
               <div className="inline-flex items-center gap-10">
                 {data.map((brand, index) => (
                   <div key={index} className="flex items-center gap-4 px-8 py-4">
                     <img src={brand.image} alt={brand.name} className="h-16 w-auto object-contain filter grayscale hover:grayscale-0 transition duration-400" />
                     <span className="text-2xl text-transparent font-semibold">{brand.name}</span>
                   </div>
                 ))}
               </div>
             </marquee>
           </div>
         </div>
       </div>
     );
   };
   
   export default Brands;
   