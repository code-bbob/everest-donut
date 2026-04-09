import {Helmet} from "react-helmet";

export default function Menu () {

    const menu = [
        {
          name: "Snowy Coconut Dream",
          price: 3.99,
          description: "A soft, fluffy donut coated in creamy coconut flakes with a hint of vanilla.",
          image: "/menu/chocolateDonut.png",
        },
        {
          name: "Chocolate Bliss",
          price: 4.49,
          description: "Rich, chocolate-glazed donut topped with chocolate shavings for the ultimate cocoa experience.",
          image: "/menu/strawberryDonut.png",
        },
        {
          name: "Strawberry Delight",
          price: 3.79,
          description: "A classic strawberry-glazed donut with a fresh berry drizzle and sprinkles.",
          image: "/menu/sweetcocoDonut.png",
        },
        {
          name: "Strawberry Delight",
          price: 3.79,
          description: "A classic strawberry-glazed donut with a fresh berry drizzle and sprinkles.",
          image: "/menu/sweetcocoDonut.png",
        },
        {
          name: "Strawberry Delight",
          price: 3.79,
          description: "A classic strawberry-glazed donut with a fresh berry drizzle and sprinkles.",
          image: "/menu/sweetcocoDonut.png",
        },
        {
          name: "Strawberry Delight",
          price: 3.79,
          description: "A classic strawberry-glazed donut with a fresh berry drizzle and sprinkles.",
          image: "/menu/sweetcocoDonut.png",
        },
      ];    

    return (
         <>
        <div className="wrapper">
            <div>
                 <div>
                      <Helmet>
                        <title>Menu | Yak-Donut Nestled in Namche Bazaar</title>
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
            </div>
            <div className="menu  bg-home px-5 sm:px-10 py-28 md:py-40">
                <div className="text-center mb-16">
                    <p className= " text-3xl md:text-5xl text-big mb-3">
                Donut Dreams, Freshly Baked for You!
                    </p>
                    <p className="text-title text-lg md:text-xl">Indulge in a world of mouthwatering donuts, made with love and the finest ingredients. From glazed to gourmet, each bite promises a sweet escape. Browse our menu and discover your new favorite treat!</p>
                </div>
                <div className="mb-20"  id="customer-favorite ">
                    <p className="text-3xl font-bold text-center text-big mb-10 md:mb-16 capitalize font-fustat">customer favorite</p>
                    <div className="flex flex-wrap justify-center sm:justify-between md:justify-center gap-10 lg:gap-14">
                        {
                            menu.map((el,i)=>{
                                return (
                                        <div className="w-[60vw] sm:w-[38vw] md:w-[25vw] lg:w-[26vw]  hover:scale-[102%]   text-white  rounded-xl group cursor-pointer " key={i}>
                                        <div className="group-hover:rotate-180 duration-700 transition-all relative mb-5 md:mb-2 bg-title rounded-full border-2 border-red-300   ">
                                        <img className="w-[60vw] md:w-[27vw]" src="/menu/items/plate.png" alt="" />
                                        <img className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[37vw] sm:w-[27vw] md:w-[16vw] " src={`${el.image}`} alt={`${el.name}`} />
                                        </div>
                                        <div className="flex justify-between w-full items-center mb-3">
                                            <p className="font-fustat text-lg  whitespace-nowrap font-black">{el.name}</p>
                                            <p className="text-lg font-bold">{el.price}</p>
                                        </div>
                                        <div>
                                            <p className="text-md text-gray-200 text-center">{el.description}</p>
                                        </div>
                                        </div>
                                )
                            })
                        }

                    </div>
                </div>     
                <div className="mb-16 md:mb-20"  id="daily-items ">
                    <p className="text-3xl font-bold text-center text-big mb-10 md:mb-16 capitalize font-fustat">Daily Items</p>
                    <div className="flex flex-wrap justify-center gap-10 md:gap-14">
                        {
                            menu.map((el,i)=>{
                                return (
                                  <div className="w-[60vw] sm:w-[38vw] md:w-[25vw] lg:w-[26vw]  hover:scale-[102%]   text-white  rounded-xl group cursor-pointer " key={i}>
                                        <div className="group-hover:rotate-180 duration-700 transition-all relative mb-5 md:mb-2 bg-title rounded-full border-2 border-red-300 w-fit ">
                                        <img className="w-[60vw] md:w-[27vw]" src="/menu/items/plate.png" alt="" />
                                        <img className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[37vw] sm:w-[27vw] md:w-[16vw] " src={`${el.image}`} alt={`${el.name}`} />
                                        </div>
                                        <div className="flex justify-between w-full items-center mb-3">
                                            <p className="font-fustat text-lg  whitespace-nowrap font-black">{el.name}</p>
                                            <p className="text-lg font-bold">{el.price}</p>
                                        </div>
                                        <div>
                                            <p className="text-md text-gray-200 text-center">{el.description}</p>
                                        </div>
                                        </div>
                          )
                            })
                        }

                    </div>
                </div>     
                <div className="" >
                    <p className="text-3xl font-bold text-center text-big mb-10 md:mb-16 capitalize font-fustat">Our Speciality</p>
                    <div className="flex flex-wrap justify-center gap-10 md:gap-14">
                        {
                            menu.map((el,i)=>{
                                return (
                                  <div className="w-[60vw] sm:w-[38vw] md:w-[25vw] lg:w-[26vw]  hover:scale-[102%]   text-white  rounded-xl group cursor-pointer " key={i}>
                                        <div className="group-hover:rotate-180 duration-700 transition-all relative mb-5 md:mb-2 bg-title rounded-full border-2 border-red-300 w-fit ">
                                        <img className="w-[60vw] md:w-[27vw]" src="/menu/items/plate.png" alt="" />
                                        <img className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[37vw] sm:w-[27vw] md:w-[16vw] " src={`${el.image}`} alt={`${el.name}`} />
                                        </div>
                                        <div className="flex justify-between w-full items-center mb-3">
                                            <p className="font-fustat text-lg  whitespace-nowrap font-black">{el.name}</p>
                                            <p className="text-lg font-bold">{el.price}</p>
                                        </div>
                                        <div>
                                            <p className="text-md text-gray-200 text-center">{el.description}</p>
                                        </div>
                                        </div>
                          
                                    
                                )
                            })
                        }

                    </div>
                </div>     
             
            </div>
        </div>
         </>
    )
}