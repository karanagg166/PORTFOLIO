"use client";
import React, { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { cn } from "../../utils/cn";
import Link from "next/link";
import { ResumeNavLink } from "./ResumeButton";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    short?: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();

  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    // Check if current is not undefined and is a number
    if (typeof current === "number") {
      const direction = current - (scrollYProgress.getPrevious() ?? 0);

      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <m.div
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "flex max-w-fit border-white/[0.2] fixed top-10 inset-x-0 mx-auto border bg-black-100 rounded-full  shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] px-4 py-3 sm:px-10 sm:py-5 items-center justify-center space-x-2.5 sm:space-x-4" ,
          className
        )}
      >
        {navItems.map((navItem, idx) => (
          <Link
            key={`link=${idx}`}
            href={navItem.link}
            className={cn(
              "relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500"
            )}
          >
            <span className="block sm:hidden">{navItem.icon}</span>
            <span className="text-xs sm:text-sm whitespace-nowrap !cursor-pointer">
              <span className="sm:hidden">{navItem.short ?? navItem.name}</span>
              <span className="hidden sm:inline">{navItem.name}</span>
            </span>
          </Link>
        ))}
        <ResumeNavLink />
      </m.div>
    </AnimatePresence>
  );
};
