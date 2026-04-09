import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


interface people {
    name: string,
    image: string,
    review: string,
    stars: number
}

function Testimonials() {

    const peoples: people[] = [
        {
            name: "Olivia",
            image: "/testimonials/person.jpg",
            review: "Yak Donut was the perfect stop after a long trek! The donut was rich and flavorful.",
            stars: 4
        },
        {
            name: "chris",
            image: "/testimonials/person.jpg",
            review: "Yak Donut was the perfect stop after a long trek! The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!",
            stars: 5
        },
        {
            name: "daniel",
            image: "/testimonials/person.jpg",
            review: "Absolutely loved the yak milk donut! It was so soft and creamy, perfect after a cold morning in the Himalayas.The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!",
            stars: 4
        },
        {
            name: "Olivia",
            image: "/testimonials/person.jpg",
            review: "Yak Donut was the perfect stop after a long trek! The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!",
            stars: 4
        },
        {
            name: "chris",
            image: "/testimonials/person.jpg",
            review: "Yak Donut was the perfect stop after a long trek! The donut was rich and flavorful.It was so soft and creamy, perfect after a cold morning in the Himalayas.",
            stars: 5
        },
        {
            name: "daniel",
            image: "/testimonials/person.jpg",
            review: "Absolutely loved the yak milk donut! It was so soft and creamy, perfect after a cold morning in the Himalayas.It was so soft and creamy, perfect after a cold morning in the Himalayas.It was so soft and creamy, perfect after a cold morning in the Himalayas.",
            stars: 4
        },
        {
            name: "Olivia",
            image: "/testimonials/person.jpg",
            review: "Yak Donut was the perfect stop after a long trek! The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!",
            stars: 4
        },
        {
            name: "chris",
            image: "/testimonials/person.jpg",
            review: "Yak Donut was the perfect stop after a long trek! The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!",
            stars: 5
        },
        {
            name: "daniel",
            image: "/testimonials/person.jpg",
            review: "Absolutely loved the yak milk donut! It was so soft and creamy, perfect after a cold morning in the Himalayas.It was so soft and creamy, perfect after a cold morning in the Himalayas.It was so soft and creamy, perfect after a cold morning in the Himalayas.It was so soft and creamy, perfect after a cold morning in the Himalayas.",
            stars: 4
        },
    ]
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 1000,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 630,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="wrapper min-h-screen h-full bg-home">
      <div className="testimonials-section  w-full p-5 sm:px-10 md:px-20 pt-12 ">
        <h1 className="font-title text-title text-4xl text-center mb-10">
          Yak Donut Flavors <br /> That Everyone Enjoyed
        </h1>
        <div className="xl:hidden">
          <Slider className="" {...settings}>
            {peoples.map((el, i) => {
              return <SingleCard el={el} key={i} />;
            })}
          </Slider>
        </div>
        <div className="hidden xl:block columns-3 gap-5 space-y-5">
                    {
                        peoples.map((el,i)=>{
                            return (
                                <>
                                 <div key={i} className='col-span-1 h-fit  mx-auto px-5 py-3 relative rounded-2xl bg-title cursor-pointer  ' >
                                    <div className='flex flex-col items-start justify-start h-full'>
                                        <div className="flex justify-between w-full">
                                        <div className="flex items-center justify-start gap-x-2   mb-3 w-fit">
                                    <img className='2xl:w-[4vw] 2xl:h-[10vh] xl:w-[3.2vw] xl:h-[7vh]  rounded-full border-2 border-white object-cover object-top  ' alt='asdasd' src={`${el.image}`} />
                                    <div className="flex flex-col">
                                    <p className='capitalize text-start  text-black text-lg border-white leading-4'>{el.name}</p>
                                    <div className='flex items-center -mx-1'>
                                        {
                                            [...Array(el.stars)].map((i)=>(
                                                <img key={i} className='2xl:w-10 2xl:h-10 h-5 w-5 '  alt='asdasd' src={"/testimonials/Star.svg"} />
                                            )) 
                                        }
                                    </div>
                                    </div>
                                    </div>
                                    <img className='2xl:w-[4vw] 2xl:h-[10vh]  w-[3vw] h-[6vh]  rounded-full border-2 border-white object-cover object-top  ' alt='asdasd' src="/navimage.png" />
                                    </div>
                                    <p className='text-sm text-start text-black'>{el.review}</p>
                                    </div>
                                </div>
                                </>
                            )
                        })
                    }


                </div>
      </div>
    </div>
  );
}


export default Testimonials;

interface SingleCardProps {
  el: people;
}

function SingleCard({ el }: SingleCardProps) {
  return (
    <>
      <div className="h-[300px]  w-[65vw] sm:w-[40vw] md:w-[22vw] mx-auto px-5 relative rounded-2xl bg-gradient-to-b from-amber-900 to-home  ">
        <img
          className="absolute -top-14 left-[50%] -translate-x-[50%] w-[100px] h-[100px] rounded-full border-2 border-white object-cover object-top  "
          height={200}
          width={200}
          alt="asdasd"
          src={`${el.image}`}
        />
        <div className="mt-20 h-fit flex flex-col gap-3 items-center justify-start ">
          <p className="capitalize text-center  text-white text-xl mt-16">
            {el.name}
          </p>
          <div className="flex justify-start items-start ">
            {[...Array(el.stars)].map((i) => (
              <img
                key={i}
                className="h-5 w-5"
                height={50}
                width={50}
                alt="asdasd"
                src={"/testimonials/Star.svg"}
              />
            ))}
          </div>
          <p className="text-sm text-center  text-white">{el.review}</p>
        </div>
      </div>
    </>
  );
}
