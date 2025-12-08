import React from "react";

const Banner: React.FC = () => {
  return (
    <section className="relative w-full">
      <div className="relative w-full h-60 md:h-[420px] lg:h-[500px]">
        <img
          src="/image/Banner.png"
          alt="Banner"
          className="
                     w-full h-full
                     object-cover 
                     object-right         
                     md:object-center      
                     lg:object-cover lg:object-center
                     "
        />

        <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/50 to-transparent"></div>

        <div className="absolute inset-0 flex flex-col justify-center px-5 md:px-12 lg:px-20 text-white">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-snug">
            Check Your Eligibility Instantly with
          </h1>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mt-2 text-green-400">
            Age Calculator
          </h2>

          <p className="mt-4 text-sm md:text-base lg:text-lg max-w-xl text-gray-200">
            Enter your details to instantly know your exact age and check
            eligibility for NDA, CDS, AFCAT & other defence exams.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Banner;
