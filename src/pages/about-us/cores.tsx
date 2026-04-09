
export default function Core(){


    const items = [
        {   
            index: 0,
            name:"Authenticity",
            image: "/aboutus/Vector.png",
            description: "Staying true to Himalayan flavors by using locally sourced ingredients like yak milk and butter"
        },
        {
            index: 1,
            name:"Hospital",
            image: "/aboutus/Vector1.png",
            description: "Creating a warm and welcoming space for trekkers, climbers, and locals to enjoy a moment of comfort"
        },
        {
            index: 1,
            name:"Quality & Freshness",
            image: "/aboutus/Vector2.png",
            description: "Ensuring every donut is made with the finest ingredients and served fresh and delicious"
        },
        {
            index: 0,
            name:"Sustainability",
            image: "/aboutus/Vector3.png",
            description: "Committed to eco-friendly practices, reducing waste, and preserving the natural beauty of the Himalayas"
        },
    ]


    return (
        <>
        <div className="wrapper">
            <div className="core p-5 sm:p-10 md:p-20 mt-10 md:mt-0">
                <p className="text-3xl md:text-5xl text-center text-title mb-12 capitalize font-bold">our core values</p>
                <div className="flex items-center flex-wrap justify-center sm:flex sm:flex-wrap  sm:justify-between space-y-7 ">
                    {
                        items.map((el,i )=>{    
                            return (
                                <div className={`${el.index % 2 == 0 ? "bg-title  text-black" : "border-title border-2 bg-transparent text-big "} w-[65vw] h-[28vh] sm:h-[35vh] lg:h-[50vh] sm:w-[40vw] lg:w-[42vw]   flex font-tallboy items-center justify-center cursor-pointer rounded-full relative overflow-hidden group z-10 `} key={i}>
                                    <div className={`${el.index % 2 == 0 ? "bg-home  border-2 border-title" : "bg-title"} group-hover:scale-100 scale-0 origin-top-left duration-300 transition-all delay-100 absolute top-0  left-0 h-full w-full rounded-full z-20`}></div>
                                    <div className=" flex flex-col items-center">
                                    <img className="h-10 w-10 mb-3 relative z-20" src={`/aboutus/Vector${i}.png`} alt="" />
                                        <p className={`text-6xl sm:text-7xl  lg:text-9xl group-hover:${el.index % 2 == 0 ? "text-big" : "text-home"} relative z-20`}>{el.name}</p>
                                    </div>
                                    </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
        </>
    )
}