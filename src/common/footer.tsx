import { VelocityScroll } from "../components/magicui/scroll-based-velocity";

function Footer() {
  return (
    <>
      <div className="wrapper bg">
        <div className="footer h-full bg-home  pt-5">
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden mb-10 text-white">
            <VelocityScroll>SAVOR THE SWEETNESS</VelocityScroll>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#3c221e]"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#3E2723]"></div>
          </div>
          <div className="border-t text-white border-white py-5 sm:px-10 p-5 md:px-20 flex flex-col items-center md:gap-0 gap-3 md:flex md:flex-row md:items-center md:justify-between ">
            <p className="text-title">
              &copy; 2025 Yak-Donuts | All Rights Reserved
            </p>
            <div className="flex gap-2 items-start">
              <p className="capitalize text-title ">designed and developed by </p>
              <p className="text-title font-semibold">Mindrisers</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
