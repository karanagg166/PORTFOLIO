"use client"
import { cn } from "../../utils/cn";
import { BackgroundGradientAnimation } from "./GradientBg";
import { useState } from "react";
import { MagicButton } from "./MagicButton";
import { IoCopyOutline } from "react-icons/io5";
import { FaLocationArrow } from "react-icons/fa";
import { SiLeetcode, SiCodeforces } from "react-icons/si";
import Image from "next/image";



export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto ",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  id,
  img,
  imgClassName,
  titleClassName,
  spareImg,
  link,
  linkText,
  link2,
  linkText2,

}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  
  id?:number;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?:string;
  link?: string;
  linkText?: string;
  link2?: string;
  linkText2?: string;
}) => {

  const [copied, setCopied] = useState(false);

  const handleCopy = async (event?: React.MouseEvent<HTMLButtonElement>) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    await navigator.clipboard.writeText('aggarwalkaran241@gmail.com');
    setCopied(true);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;
    const { default: confetti } = await import('canvas-confetti');
    const rect = event?.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 120,
      spread: 75,
      startVelocity: 35,
      colors: ['#CBACF9', '#E2CBFF', '#393BB2', '#f0abfc'],
      origin: rect
        ? { x: (rect.left + rect.width / 2) / window.innerWidth, y: (rect.top + rect.height / 2) / window.innerHeight }
        : { y: 0.7 },
    });
  };

  return (
    <div
      className={cn(
        "row-span-1 relative overflow-hidden rounded-3xl group/bento hover:shadow-2xl hover:shadow-purple-500/10 transition duration-200 shadow-input dark:shadow-none flex flex-col justify-between space-y-4 border border-white/10",
        className
      )}
      style={{
        background: "rgb(4,7,29)",
        backgroundColor: "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    > 
      <div className={`${id === 6 ? 'flex justify-center' : ''} h-full`}>
        <div className="w-full h-full absolute">
          {img && (
            <Image fill
              src={img}
              alt={img}
              className={cn(
                imgClassName,
                'object-cover object-center w-full h-full flex justify-end opacity-35',
              )}
            />
          )}
        </div>
        <div className={`absolute right-0 -bottom-5 ${id === 5 ? 'w-full h-full opacity-80' : 'w-full h-full'}`}>
          {spareImg && (
            <Image fill
              src={spareImg}
              alt={spareImg}
              className='object-cover object-center w-full h-full'
            />
          )}
        </div>
        {id === 6 && (
          <BackgroundGradientAnimation>
            {/* <div className="absolute z-50 flex items-center justify-center text-white font-bold "/> */}
          </BackgroundGradientAnimation>
        )}

        <div className={cn(titleClassName, 'group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10')}>
          <div className="font-sans font-extralight text-white-200 text-sm md:text-xs lg:text-base z-10">
            {description}
          </div>
          {typeof title === 'string' ? (
            <div className={` ${titleClassName} font-sans text-lg font-bold lg:text-3xl max-w-96 z-10`} dangerouslySetInnerHTML={{ __html: title }} />
          ) : (
            <div className={` ${titleClassName} font-sans text-lg font-bold lg:text-3xl max-w-96 z-10`}>{title}</div>
          )}

          {id === 2 ? (
            <div className="mt-4 z-10 flex gap-3">
                {link && (
                    <a href={link} target="_blank" rel="noopener noreferrer" aria-label="LeetCode profile" className="flex items-center gap-2 p-4 bg-[#10132E] rounded-lg border border-white/10 hover:scale-105 transition-transform">
                        <SiLeetcode aria-hidden="true" className="text-3xl text-white" />
                        <FaLocationArrow className="text-lg text-white" />
                    </a>
                )}
                {link2 && (
                    <a href={link2} target="_blank" rel="noopener noreferrer" aria-label="Codeforces profile" className="flex items-center gap-2 p-4 bg-[#10132E] rounded-lg border border-white/10 hover:scale-105 transition-transform">
                        <SiCodeforces aria-hidden="true" className="text-3xl text-white" />
                        <FaLocationArrow className="text-lg text-white" />
                    </a>
                )}
            </div>
          ) : (
            link && (
            <div className="mt-4 z-10 flex flex-col gap-2">
                <a href={link} target="_blank" rel="noopener noreferrer">
                    <MagicButton 
                        title={linkText || "View Proof"} 
                        icon={<FaLocationArrow />}
                        position="right"
                        otherClasses="bg-[#161a31]!"
                    />
                </a>
                {link2 && (
                    <a href={link2} target="_blank" rel="noopener noreferrer">
                        <MagicButton 
                            title={linkText2 || "View Proof"} 
                            icon={<FaLocationArrow />}
                            position="right"
                            otherClasses="bg-[#161a31]!"
                        />
                    </a>
                )}
            </div>
            )
          )}

          {id === 3 && (
            <div className="flex gap-1 lg:gap-4 w-fit absolute -right-3 lg:-right-2">
              <div className="flex flex-col gap-3 lg:gap-5">
                {['Python', 'FastAPI', 'LangGraph', 'Next.js'].map((item) => (
                  <span key={item} className="py-2 lg:py-4 lg:px-3 px-3 text-xs lg:text-base opacity-50 lg:opacity-100 rounded-lg text-center bg-[#10132E]">
                    {item}
                  </span>
                ))}
                <span className="py-4 px-3 rounded-lg text-center bg-[#10132E]" />
              </div>
              <div className="flex flex-col gap-3 lg:gap-5">
                <span className="py-4 px-3 rounded-lg text-center bg-[#10132E]" />
                {['TypeScript', 'PostgreSQL', 'Redis', 'Docker'].map((item) => (
                  <span key={item} className="py-2 lg:py-4 lg:px-3 px-3 text-xs lg:text-base opacity-50 lg:opacity-100 rounded-lg text-center bg-[#10132E]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {id === 6 && (
            <div className="mt-5 relative">
              <MagicButton title={copied ? 'Email Copied' : 'Copy my Email'}
                icon={<IoCopyOutline />}
                position="left"
                otherClasses="bg-[#161a31]!"
                handleClick={handleCopy}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
