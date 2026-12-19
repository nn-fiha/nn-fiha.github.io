import React from 'react'

const educationItems = [
  {
    period: '2024 - 2026',
    level: 'M.Sc.',
    degree: 'Master of Science in Computer Science and Engineering',
    institution: 'Jahangirnagar University',
    location: 'Savar, Dhaka',
    cgpa: '3.83',
    scale: '4.00',
    rank: '7th',
    cohort: '44',
  },
  {
    period: '2019 - 2024',
    level: 'B.Sc.',
    degree: 'Bachelor of Science in Computer Science and Engineering',
    institution: 'Jahangirnagar University',
    location: 'Savar, Dhaka',
    cgpa: '3.69',
    scale: '4.00',
    rank: '9th',
    cohort: '59',
  },
]

const Education = () => {
  return (
    <section id='education' className='p-8 mb-4 md:mb-8'>
      <div className='max-w-5xl mx-auto md:px-8'>
        <h2 className='text-2xl font-bold text-left dark:text-white mb-7'>Educational Background</h2>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div className='border-t border-slate-200 dark:border-ink-line mb-10'></div>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        {/* stacks on phones; this project sets the sm breakpoint to 350px, so switch at md */}
        <div className='grid gap-8 md:gap-0 md:grid-cols-2 md:divide-x md:divide-slate-200 md:dark:divide-ink-line'>
          {educationItems.map((item, idx) => (
            <div key={idx} className='flex flex-col text-left md:px-8 md:first:pl-0 md:last:pr-0'>
              <p className='text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400'>
                {item.level}
                <span className='mx-2 text-slate-300 dark:text-zinc-600'>&middot;</span>
                {item.period}
              </p>

              <h3 className='mt-3 font-semibold text-base leading-snug text-slate-900 dark:text-white'>{item.degree}</h3>
              <p className='mt-1.5 text-sm text-slate-800 dark:text-zinc-300'>
                {item.institution}
                <span className='text-slate-500 dark:text-zinc-400'> &middot; {item.location}</span>
              </p>

              <p className='mt-3 text-[13px] text-slate-500 dark:text-zinc-400'>
                <strong className='font-semibold text-slate-900 dark:text-white'>{item.cgpa}</strong>
                {` / ${item.scale} CGPA`}
                <span className='mx-2 text-slate-300 dark:text-zinc-600'>&middot;</span>
                <strong className='font-semibold text-slate-900 dark:text-white'>{item.rank}</strong>
                {` of ${item.cohort} in class`}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
