import gsap from "gsap";
import TextPressure from "../../components/magicui/text-pressure";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Story from "./story";
import Menu from "./menu";
import Testimonials from "./testimonials";
import Form from "./contact";
import {Helmet} from "react-helmet";

gsap.registerPlugin(ScrollTrigger)

function Hero() {

    
  return (
    <div  className="wrapper ">
      <div>
      <Helmet>
        <title>Yak-Donut Nestled in Namche Bazaar</title>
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
      <div className="h-[100dvh] md:h-screen bg-home bg-cover pt-24 px-5 sm:px-10 lg:px-20 text-white flex flex-col overflow-hidden sm:gap-0 gap-5">
        <div className="flex flex-col sm:mt-0 mt-[50%]  gap-y-5 sm:gap-0 items-center sm:flex sm:flex-row h-fit sm:h-[40vh]  relative ">
          <div className=" sm:mt-0  text-center sm:text-start sm:flex  sm:flex-1  sm:items-end h-full">
            <p className="text-2xl font-fustat font-semibold capitalize text-big">Taste the himalayan <br />authentic flavor </p>
          </div>
          <div className="sm:flex  sm:justify-end sm:items-end h-full  ">
            <p className="text-2xl font-fustat font-semibold capitalize text-big">Baked with Love,<br /> Served with Joy</p>
          </div>  
        </div>
        <div  className="" style={{ position: "relative" }}>
          <TextPressure
            className="capitalize  "
            text="Yak Donuts"
            flex={true}
            alpha={false}
            stroke={false}
            width={true}
            weight={true}
            italic={true}
            textColor="#ffffff"
            strokeColor="#ff0000"
            minFontSize={250}
          />
        </div>
      </div>
      <Story />
      <Menu />
      <Testimonials />
      <Form />

    </div>
  );
}

export default Hero;
