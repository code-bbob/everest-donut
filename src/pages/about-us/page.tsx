import CircularText from "@/components/magicui/circular-text";
import { useRef, useState } from "react";
import OurStory from "./our-story";
import Benefits from "./benefits";
import Core from "./cores";
import { Helmet } from "react-helmet";


export default function Aboutus (){

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const togglePlayPause = () => {
      if (videoRef.current) {
        if (isPlaying) {
          videoRef.current.pause();
        } else {
          videoRef.current.play();
        }
        setIsPlaying(!isPlaying);
      }
    };

    return (
        <>
        <div className="wrapper  bg-home">
          <div>
          <Helmet>
                        <title>About-us | Yak-Donut Nestled in Namche Bazaar</title>
                        <meta
                          name="description"
                          content="Yak-Donut Nestled in Namche Bazaar, it crafts artisanal donuts using locally sourced yak milk, organic honey, and hand-ground Himalayan spices."
                        />
                        <meta
                          property="og:title"
                          content="About-us | Yak-Donut Nestled in Namche Bazaar"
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
            <div className="aboutus pt-28 pb-10  md:py-28 md:pt-40 p-5 sm:px-10 md:px-20">
            <div className="text-center mx-auto mb-10 md:mb-28  md:w-[70vw]">
                    <p className="text-3xl md:text-5xl text-big mb-5">
                    Our Sweet Story
                    </p>
                    <p className="text-title text-lg md:text-xl ">At Yak Donuts, we're more than just a bakery – we're a family driven by a love for crafting the perfect donut. From our humble beginnings to becoming a community favorite, every donut we make tells a story of passion, creativity, and sweetness. Join us on this delicious journey!
</p>
                </div>
                <div className="relative  md:pb-16  ">
            <video ref={videoRef}
        className="w-[80vw] opacity-80 text-center mx-auto rounded-xl "
        loop
        muted
        >
        <source src="/aboutus/aboutus.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {
         !isPlaying ?  <div  className="cursor-pointer absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 md:absolute md:top-1/3 md:-translate-x-1/2 md:left-1/2 md:-translate-y-1/4 z-10">
        <div className="relative">
        <svg onClick={togglePlayPause} className="w-[16vw] md:w-[5vw] z-10 absolute top-1/2 -translate-x-1/2 left-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 72 72"><path fill="#fff" d="M20.084 54.88c.467.172.992.286 1.517.286c.817 0 1.635-.285 2.335-.743l28.89-15.388l.291-.286c.759-.744 1.167-1.659 1.167-2.689s-.408-2.002-1.167-2.688l-.292-.286l-28.89-15.502c-1.05-.801-2.567-.973-3.851-.458c-1.46.572-2.393 2.002-2.393 3.547v30.66c0 1.545.934 2.976 2.393 3.548"/><path fill="none"  stroke-linejoin="round" stroke-width="2" d="M19.582 55.606c.484.178 1.03.297 1.575.297c.849 0 1.697-.297 2.425-.772l30-15.98l.303-.296c.788-.772 1.212-1.723 1.212-2.792s-.425-2.08-1.212-2.792l-.303-.297l-30-16.098c-1.091-.832-2.667-1.01-4-.475c-1.516.594-2.485 2.079-2.485 3.683v31.84c0 1.603.97 3.088 2.485 3.682Z"/></svg>

        <CircularText

text="Yak*Donuts*"

onHover="speedUp"

spinDuration={20}

className="custom-class"

/>
</div>

        </div> :  <div  className="cursor-pointer absolute top-1/4 md:top-1/3 -translate-x-1/2 left-1/2 -translate-y-1/4 z-10">
        <div className="relative">
        <svg onClick={togglePlayPause} className="z-20 absolute top-1/2 -translate-x-1/5 -translate-y-1/5 left-1/2" xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 72 72"><path fill="white" d="M16 19q-.825 0-1.412-.587T14 17V7q0-.825.588-1.412T16 5t1.413.588T18 7v10q0 .825-.587 1.413T16 19m-8 0q-.825 0-1.412-.587T6 17V7q0-.825.588-1.412T8 5t1.413.588T10 7v10q0 .825-.587 1.413T8 19"/></svg>
        <CircularText

text="Yak*Donuts*"

onHover="speedUp"

spinDuration={20}

className="custom-class"

/>
</div>

        </div> 
      }
      </div>
            </div>
            <OurStory />
            <Benefits />
            <Core />
        </div>
        </>
    )
}