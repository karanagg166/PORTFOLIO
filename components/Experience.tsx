import { workExperience } from '@/data'
import React from 'react'
import { Timeline } from './ui/Timeline'
import Image from 'next/image'

const Experience = () => {
  const data = workExperience.map((item) => ({
    title: item.date,
    content: (
      <div>
        <div className="flex items-center gap-4 mb-4">
          <Image
            src={item.thumbnail}
            alt=""
            width={64}
            height={64}
            className="rounded-lg object-cover h-16 w-16"
          />
          <div className="flex flex-col">
            <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">{item.title}</h3>
            <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
              {item.org} • {item.location}
            </span>
          </div>
        </div>

        <ul className="text-neutral-600 dark:text-neutral-300 text-base font-normal mb-8 space-y-2">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2">
              <span aria-hidden="true" className="text-purple shrink-0">•</span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-4">
          {item.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-medium bg-[#10132E] text-neutral-200 border border-white/[0.1]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <div className='w-full' id='experience'>
        <Timeline data={data} />
    </div>
  )
}

export default Experience
