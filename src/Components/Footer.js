const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-200 to-gray-500 mt-20 text-gray-900 p-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-10 gap-10">
        <div className="col-span-7 flex flex-col pr-10 border-r border-black">
          <div className="flex justify-between">
            <div>
              <h2 className="text-2xl font-semibold flex items-center space-x-2">
                <span className="bg-black text-white px-2 py-1 rounded">fiXit</span>
              </h2>
              <p className="mt-2 text-gray-700">
                Unlock hidden performance with the power of AI.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10">
              <div>
                <h3 className="text-lg font-semibold">COMPANY</h3>
                <ul className="mt-2 space-y-2 text-gray-700">
                  <li>About Us</li>
                  <li>Privacy</li>
                  <li>Payment</li>
                  <li>Terms & Conditions</li>
                  <li>Pricing & Refund Policy</li>
                  <li>See it in Action</li>
                  <li>Contact Us ▼</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold">SOCIAL MEDIA</h3>
                <ul className="mt-2 space-y-2 text-gray-700">
                  <li>X (Twitter)</li>
                  <li>LinkedIn</li>
                </ul>
              </div>
            </div>
          </div>
          <p className="border-black bg-black my-4 h-[1.5px] w-full" ></p>
          <div className="mt-10">
            <p className="font-bold text-3xl">Looking to fix your broken sales process?</p>
            <p className="text-gray-700 text-lg">Start your journey <a href="#" className="text-blue-500">here.</a></p>
          </div>
        </div>
        <div className="col-span-3 flex flex-col items-start ">
          <h2 className="text-5xl font-semibold text-white mt-20">Get Started</h2>
          <button className="mt-4 bg-black text-white px-5 py-2 rounded-full shadow-md hover:opacity-80">
            Book a Demo
          </button>
        </div>
        
      </div>
      <hr className="border-black my-10" />
      <div>
        <h3 className="text-center font-light font-sm">Copyright © 2025</h3>
        <p className="text-center font-light font-sm">All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
