"use client";

import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import { ComponentPropsWithoutRef, FC, ReactNode, useRef } from "react";

import { cn } from "@/lib/utils";

export interface TextRevealProps extends ComponentPropsWithoutRef<"div"> {
  children: string;
}

export const TextReveal: FC<TextRevealProps> = ({ children, className }) => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  if (typeof children !== "string") {
    throw new Error("TextReveal: children must be a string");
  }

  const words = children.split(" ");
  return (
    <div ref={targetRef} className={cn("relative z-0 h-[200vh]", className)}>
      <div
        className={
          "sticky top-0 mx-auto flex h-[50%] w-full sm:w-[90vw] md:w-[70vw] lg:w-[70vw] items-center justify-center md:translate-x-1/5 bg-transparent px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-[5rem]"
        }
      >
        <p
          ref={targetRef}
          className={
            "font-fustat inline-flex flex-wrap text-xl sm:text-2xl md:text-3xl font-bold xl:text-[2rem] space-x-0 text-left leading-normal"
          } 
        >
          <span className="text-big font-bold">Yak&nbsp;Donut,</span>
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </div>
  );
};

interface WordProps {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}

const Word: FC<WordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative mx-0.5 sm:mx-1 lg:mx-1.5">
      <span className="absolute opacity-0">{children}</span>
      <motion.span
        style={{ opacity: opacity }}
        className={"text-title"}
      >
        {children}
      </motion.span>
    </span>
  );
};