import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
import { Helmet } from "react-helmet"


gsap.registerPlugin(ScrollTrigger)

export default function Ourventures(){



    const imgRef1 = useRef<HTMLDivElement | null >(null)
    const imgRef2 = useRef<HTMLDivElement | null >(null)

    useEffect(() => {
        gsap.to(imgRef1.current, {
          rotation: 180,
          scrollTrigger: {
            trigger: imgRef1.current,
            start: "top 50%", // Starts when the div enters viewport
            markers: false,
            end: "bottom top", // Ends when div leaves viewport
            scrub: 1, // Smooth transition while scrolling
          },
        });
        gsap.to(imgRef2.current, {
          rotation: -180,
          scrollTrigger: {
            trigger: imgRef2.current,
            start: "top 50%", // Starts when the div enters viewport
            markers: false,
            end: "bottom top", // Ends when div leaves viewport
            scrub: 1, // Smooth transition while scrolling
          },
        });
      }, []);





    return (
        <>
        <div className="wrapper">
          <div className="react-helmet">
          <Helmet>
                        <title>Our-Ventures | Yak-Donut Nestled in Namche Bazaar</title>
                        <meta
                          name="description"
                          content="Yak-Donut Nestled in Namche Bazaar, it crafts artisanal donuts using locally sourced yak milk, organic honey, and hand-ground Himalayan spices."
                        />
                        <meta
                          property="og:title"
                          content="Yak-Donut Nestled in Namche Bazaar, it crafts artisanal donuts using locally sourced yak milk, organic honey, and hand-ground Himalayan spices."
                        />
                        <meta
                          property="og:description"
                          content="Yak-Donut Nestled in Namche Bazaar, it crafts artisanal donuts using locally sourced yak milk, organic honey, and hand-ground Himalayan spices."
                        />
                        <meta property="og:image" content="/og/home.png" />
                        <meta
                          property="og:image:alt"
                          content="Dangi Group - leading diversified conglomerate in Nepal"
                        />
                        <meta property="og:image:width" content="1200" />
                        <meta property="og:image:height" content="630" />
                        <meta property="og:type" content="website" />
                        <meta property="og:url" content="https://dangigroup.vercel.app/" />
                        <meta
                          name="keywords"
                          content="Dangi Group, Leading Company in Nepal, Innovation, Industries, Home"
                        />
                        <meta name="author" content="Dangi Group" />
                        <meta property="twitter:card" content="summary_large_image" />
                        <meta
                          property="twitter:title"
                          content="Dangi Group | Leading Industries in Nepal"
                        />
                        <meta
                          property="twitter:description"
                          content="Dangi Group is the top leading company in Nepal, offering exceptional services and products across various industries."
                        />
                        <meta property="twitter:image" content="/og/home.png" />
                        <link rel="canonical" href="https://dangigroup.vercel.app/" />
                      </Helmet>
          </div>
            <div className="ventures bg-home h-full p-5 sm:px-10 md:px-20 pt-28 md:pt-40 flex flex-col items-center justify-center md:py-20">
            <div className="text-center mx-auto mb-10 md:w-[70vw]">
                    <p className="text-3xl md:text-5xl text-big mb-6 capitalize">
                    expanding the legacy
                    </p>
                    <p className="text-title text-lg md:text-xl ">From crafting the perfect donuts to exploring new flavors and experiences, our journey doesn’t stop here. Our ventures extend beyond just sweet treats—think cafés, dessert lounges, and even exclusive donut-infused beverages! We’re on a mission to bring innovation and indulgence to every bite, sip, and moment. Stay tuned as we continue to redefine the world of deliciousness! 
</p>
                </div>

                <div className=" grid grid-cols-2 items-center gap-20">
                  <div ref={imgRef1} className="group   overflow-hidden rounded-full relative"   onClick={()=>(window.location.href = "https://facebook.com")}>
                    <div  className="absolute top-0 left-0 rounded-full h-full w-full bg-black flex items-center justify-center group-hover:scale-100 scale-0 origin-top-left duration-300 delay-100 opacity-50 z-20 text-9xl text-big group-hover:cursor-pointer whitespace-nowrap capitalize">click me</div>
                    <img  className="w-[50vw] relative z-10"  src="/ventures/img1.png" alt="yak buck" />
                  </div>
                  <div ref={imgRef2}  className= "group overflow-hidden rounded-full  relative " onClick={()=>(window.location.href = "https://facebook.com")}>
                    <div  className="absolute top-0 left-0 rounded-full h-full w-full bg-black flex items-center justify-center group-hover:scale-100 scale-0 origin-top-left duration-300 delay-100 opacity-50 z-20 text-9xl text-big group-hover:cursor-pointer whitespace-nowrap capitalize">click me</div>

                    <img     className="w-[50vw] relative z-10  "  src="/ventures/everest-yak.svg" alt="everest yak" />
                  </div>
                </div>
            </div>
        </div>
        </>
    )
}