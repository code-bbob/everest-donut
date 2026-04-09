function Benefits() {

  return (
    <>
    <div className="md:px-0 px-5 sm:px-5">
        <p className="text-3xl sm:text-5xl font-bold   text-title pt-10 text-center md:pt-20">Benefits of Donut</p>
    <div className="grid grid-cols-2 md:gap-0 gap-5 sm:grid-cols-4 mt-10 md:pr-5 lg:pr-20">
        <div className="group cursor-pointer col-span-1  flex flex-col gap-10 justify-between items-center p-5 pt-20 relative z-20 overflow-hidden" >
          <div className="h-full w-full absolute top-0 left-0 bg-black rounded-full scale-0 group-hover:scale-100 duration-300 origin-top-left">
          </div>
            <p className="text-[50px] md:text-[170px] text-big group-hover:text-title relative z-20 font-tallboy uppercase tracking-wide vertical-text">quick energy boost</p>
            <img className="relative z-20" src="/homepage/donut1.png" alt="" />
        </div>
        <div className="group cursor-pointer col-span-1 bg-amber-900 text-title flex flex-col gap-10 justify-between  items-center  p-5 rounded-full pt-20 relative z-20 overflow-hidden " >
          <div className="h-full w-full absolute top-0 left-0 bg-title rounded-full scale-0 group-hover:scale-100 duration-300 origin-top-left ">

          </div>
            <p className="text-[50px] md:text-[170px] rounded-full  text-center font-tallboy uppercase  tracking-wide leading-[1] vertical-text  z-20 relative group-hover:text-big">Source of calories</p>
            <img className="relative z-20" src="/homepage/donut2.png" alt="" />
        </div>
        <div className="group cursor-pointer col-span-1 flex flex-col text-big gap-10 justify-between  items-center p-5 pt-20 relative z-20 overflow-hidden" >
          <div className="h-full w-full absolute top-0 left-0 bg-black rounded-full scale-0 group-hover:scale-100 duration-300 origin-top-left">

          </div>
            <p className="text-[50px] md:text-[170px] font-tallboy uppercase tracking-wide vertical-text whitespace-nowrap relative z-20 group-hover:text-title">source of fats</p>
            <img className="relative z-20" src="/homepage/donut3.png" alt="" />
        </div>
        <div className="group cursor-pointer col-span-1 bg-amber-900 text-title flex flex-col gap-10 justify-between  items-center p-5 rounded-full pt-20 relative z-20 overflow-hidden" >
          <div className="h-full w-full absolute top-0 left-0 bg-title rounded-full scale-0 group-hover:scale-100 duration-300 origin-top-left">

          </div>
            <p className="text-[50px] md:text-[170px] rounded-full  text-center font-tallboy uppercase tracking-wide vertical-text leading-[1.2] group-hover:text-big relative z-20 my-auto">comfort food</p>
            <img className="relative z-20" src="/homepage/donut4.png" alt="" />
        </div>
      </div>
    </div>
    </>
   
  )
}

export default Benefits