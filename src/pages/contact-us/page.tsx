import { Helmet } from "react-helmet";
import ContactForm from "../../components/contact-form";

export default function Contactus (){

    return ( 
         <div className="wrapper bg-[#3E2723] ">
          <div className="react-helmet">
          <Helmet>
                        <title>Contact-us | Yak-Donut Nestled in Namche Bazaar</title>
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
            <div className="contact-us md:py-20 h-full sm:pt-20 pt-28 p-5 sm:p-10 md:px-20">
                <div className="grid md:grid-cols-2 items-center ">
                    <div>
                        <p className="text-5xl md:text-7xl lg:text-8xl  xl:text-9xl text-center md:text-left text-big  font-fustat uppercase ">grab a bite on the go</p>

                    </div>
                    <div className= "mt-5 sm:mt-10 flex flex-col gap-10">
                        <div>
                        <p className="text-3xl font-fustat capitalize text-title text-center">get in touch with us</p>
                       
                        </div>
                        <div className="col-span-1">
          <ContactForm />
        </div>
                    </div>

                </div>
            </div>
         </div>
    )
}