import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
  duration?: number;
  bgColor?: string;
  disableAnimation?: boolean; // Add this prop
}

const TransitionOverlay: React.FC<PageTransitionProps> = ({
  children,
  duration = 0.1,
  disableAnimation = false, // Add default value
}) => {
  if (disableAnimation) {
    return <>{children}</>;
  }

  const transitionProps = {
    transition: { duration, ease: "easeInOut" as const, delay: 0.1 },
  };
  const transitionProps1 = {
    transition: { duration, ease: "easeInOut" as const, delay: 1 },
  };

  return (
    <div className="relative h-full w-full">
      {children}
      {/* Top-to-bottom animation */}
      <motion.div
        className={`fixed left-0 bottom-0 w-full h-screen overflow-hidden  z-[200] flex justify-center items-center`}
        initial={{ y: "0" }} // Start below the screen
        animate={{ y: "-100%" }} // Move to normal position
        exit={{ y: "0" }} // Exit upwards off the screen
        {...transitionProps1}
      >
        <div className="bg-[#170c00] w-full h-full flex items-center justify-center">
          </div>
      </motion.div>

      {/* Bottom-to-top animation */}
      <motion.div
        key={location.pathname}
        className={`fixed left-0 top-0 w-full h-full overflow-hidden origin-bottom z-[200] flex justify-center items-center`}
        initial={{ y: 0  }}
        animate={{ y: "-100%" }} // Move upwards off the screen
        exit={{ y: 0 }} // Reset position to normal
        {...transitionProps}
      >
        <div className="bg-home1 w-full h-full flex items-center justify-center">
          <div className="wrap flex items-center justify-center mx-auto gap-10">
            <motion.img
              className="w-[15vw]"
              src="/navimage.png"
              alt="yak-donuts"
            />
            {/* <p className="text-white text-7xl capitalize">yak donut</p> */}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TransitionOverlay;
