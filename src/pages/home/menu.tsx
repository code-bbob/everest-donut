import {  useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Menu() {

    // const div1 = useRef(null)
    const menu = useRef(null)

  // useEffect(() => {

  //   if(!menu.current) return

  //     gsap.from(div1, {
  //       opacity: 0,
  //       x: "-100%" , // Odd divs slide from left, even from right
  //       duration: 3,
  //       ease: "linear",
  //       scrollTrigger: {
  //           trigger: menu.current,
  //           start: "top 70%",
  //           end: "bottom top",
  //           // markers: true,
  //           scrub: 1,
  //           toggleActions: "play play reverse reverse",
  //       },
  //     });
    
  // }, []);

  return (
    <>
      <div className="wrapper">
        <div  className="menu">
          <div ref={menu} className="h-full  bg-gradient-to-b from-[#6F4F37] to-[#3E2723]">
            <div id="div1" className="h-[15vh] md:h-[33vh] flex px-5 sm:px-10 md:px-20  py-3 justify-between items-center bg-title relative group cursor-pointer z-20 ">
              <div className="absolute z-10 h-full w-full bg-black top-0 left-0 scale-y-0 group-hover:scale-y-100 transition-all delay-100 duration-400"></div>
              <div className=" w-[70%] relative z-20">
                <p className="text-[50px] md:text-[130px] text-big font-tallboy   ">Snowy Coconut Dream</p>
              </div>
              <img className="w-[15vw]  relative z-20 h-auto object-cover" src="/menu/chocolateDonut.png" alt="" />
            </div>
            <div id="div2" className="h-[15vh] md:h-[33vh] flex px-5 sm:px-10 md:px-20  py-3 justify-between items-center bg-transparent relative cursor-pointer group">
            <div className="absolute z-10 h-full w-full bg-black top-0 left-0 scale-y-0 group-hover:scale-y-100 transition-all duration-400 delay-100"></div>
              <img className="w-[15vw] relative z-20 h-auto object-cover" src="/menu/sweetcocoDonut.png" alt="" />
              <div className=" relative z-20 w-[70%] ">
                <p className="text-[50px] md:text-[130px]  text-title   font-tallboy">Snowy Coconut Dream</p>
              </div>
            </div>
            <div id="div3" className="h-[15vh] md:h-[33vh] relative flex px-5 sm:px-10 md:px-20 py-3  justify-between items-center bg-title cursor-pointer group">
            <div className="absolute z-10 h-full w-full bg-black top-0 left-0 scale-y-0 group-hover:scale-y-100 transition-all duration-400 delay-100"></div>
              <div className=" w-[70%] relative z-20">
                <p className="text-[50px] md:text-[130px] text-big font-tallboy">Snowy Coconut Dream</p>
              </div>
              <img className="w-[15vw] relative z-20 h-auto object-cover" src="/menu/strawberryDonut.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Menu;
