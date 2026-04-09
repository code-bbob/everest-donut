import { useEffect, useRef, useState } from "react";

export default function OurStory() {
  const [isInView, setIsInView] = useState(false);
  const divRef = useRef(null);

  useEffect(() => {
    const divElement = divRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Check if the element is in view and update the state accordingly
          if (entry.isIntersecting) {
            setIsInView(true); // Set to true when the element is in view
          } else {
            setIsInView(false); // Set to false when the element is not in view
          }
        });
      },
      {
        root: null, // Use the viewport as the root
        rootMargin: "0px", // Margin around the root (optional)
        threshold: 0.5, // 50% of the element must be visible to trigger
      }
    );

    if (divElement) {
      observer.observe(divElement); // Start observing the element
    }

    // Cleanup observer when the component unmounts
    return () => {
      if (divElement) {
        observer.unobserve(divElement); // Stop observing the element
      }
    };
  }, []); // Empty dependency array ensures this effect runs only once

  return (
    <div className="wrapper w-full pl-5 sm:pl-10 md:pl-20">
      <div className="story h-full gap-4 sm:gap-6 md:gap-10">
        <p className="text-2xl sm:text-3xl md:text-5xl text-big text-center capitalize mb-10 md:mb-16">
          Meet our Founders
        </p>
        
        {/* Mobile layout - stack everything vertically */}
        <div className="block sm:hidden">
          <div className="mb-8">
            <img
              className="w-[50vw] mx-auto mb-4"
              src="/aboutus/ceo2.jpg"
              alt="Mr. Yak Donut"
            />
            <div className="mt-4">
              <p className="text-3xl mb-3 text-white font-fustat capitalize ">
                mr.Yak Donut
              </p>
              <p className="text-base sm:text-lg text-title">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Perspiciatis libero, dolorum necessitatibus hic quos in
                consectetur blanditiis reprehenderit ratione earum, nesciunt
                tempore, reiciendis minus nemo? Doloremque molestias nemo
                optio officiis!
              </p>
            </div>
          </div>
          
          <div className="mt-12">
            <img
              className="w-[50vw] mx-auto mb-4"
              src="/aboutus/ceo1.jpg"
              alt="Mrs. Yak Donut"
            />
            <div className="mt-4">
              <p className="text-3xl mb-3 text-white font-fustat capitalize ">
                mrs.Yak Donut
              </p>
              <p className="text-base sm:text-lg text-title">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Perspiciatis libero, dolorum necessitatibus hic quos in
                consectetur blanditiis reprehenderit ratione earum, nesciunt
                tempore, reiciendis minus nemo? Doloremque molestias nemo
                optio officiis!
              </p>
            </div>
          </div>
        </div>
        
        {/* Desktop layout - original grid layout */}
        <div className="hidden sm:grid sm:grid-cols-2 items-start gap-6 lg:gap-10 h-[200vh] sm:h-[300vh]">
          <div className="col-span-1 ">
            <div className="h-[100vh]"></div>
            <div className="h-[90vh]">
              <p className="text-4xl lg:text-5xl xl:text-7xl mb-3 lg:mb-5 text-white font-fustat capitalize  pt-6 lg:pt-10">
                mr.Yak Donut
              </p>
              <p className="text-base lg:text-lg text-title">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Perspiciatis libero, dolorum necessitatibus hic quos in
                consectetur blanditiis reprehenderit ratione earum, nesciunt
                tempore, reiciendis minus nemo? Doloremque molestias nemo
                optio officiis!
              </p>
            </div>
            <div ref={divRef} className="h-[90vh] mt-10 lg:mt-20">
              <p className="text-4xl lg:text-5xl xl:text-7xl mb-3 lg:mb-5 text-white font-fustat capitalize  pt-6 lg:pt-10">
                mrs.Yak Donut
              </p>
              <p className="text-base lg:text-lg text-title">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Perspiciatis libero, dolorum necessitatibus hic quos in
                consectetur blanditiis reprehenderit ratione earum, nesciunt
                tempore, reiciendis minus nemo? Doloremque molestias nemo
                optio officiis!
              </p>
            </div>
          </div>
          <div className="sticky top-0">
            {isInView ? (
              <img
                className="w-full lg:w-[60vw]"
                src="/aboutus/ceo1.jpg"
                alt="Mrs. Yak Donut"
              />
            ) : (
              <img 
                className="w-full lg:w-[60vw]" 
                src="/aboutus/ceo2.jpg" 
                alt="Mr. Yak Donut" 
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}