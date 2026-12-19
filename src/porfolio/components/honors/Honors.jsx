import React from 'react'

const honors = [
  {
    title: 'NST Fellowship',
    period: '2025 – 2026',
    detail: 'National Science & Technology Fellowship, Ministry of Science and Technology, Bangladesh. Awarded under the Physical Science category to support MSc research.',
  },
  {
    title: '2nd Runner-up, Zelf Hackathon 2.0',
    period: 'Oct 2024',
    detail: 'Placed 3rd among 300+ candidates in a QA-focused hackathon.',
  },
  {
    title: 'Merit Scholarship, Jahangirnagar University',
    period: '2019 – 2025',
    detail: 'Awarded during both BSc and MSc for academic excellence (top 10%).',
  },
  {
    title: 'ITEE Fundamental IT Engineer (FE), Full Passer',
    period: 'Oct 2023',
    detail: 'Ranked 35th nationally. The ITEE is governed by IPA, Japan.',
  },
  {
    title: 'Competitive programming',
    period: '2019 – 2024',
    detail: '700+ problems solved on LeetCode, Codeforces and UVa; national contests including ICPC 2021 and Ada Lovelace NGPC 2021.',
  },
]

const Honors = () => {
  return (
    <section id='honors' className='p-8 mb-4 md:mb-8'>
      <div className='max-w-5xl mx-auto md:px-8'>
        <h2 className='text-2xl font-bold text-left dark:text-white mb-7'>Honors and Awards</h2>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div className='border-t border-slate-200 dark:border-ink-line mb-10'></div>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div>
        <ul className='divide-y divide-slate-200 dark:divide-ink-line'>
          {honors.map((item, idx) => (
            <li key={idx} className='list-none py-4 first:pt-0 last:pb-0 text-left'>
              {/* stacks on phones; this project sets the sm breakpoint to 350px, so switch at md */}
              <div className='md:flex md:items-baseline md:justify-between md:gap-6'>
                <h3 className='font-semibold text-base dark:text-white'>{item.title}</h3>
                <span className='block mt-1 md:mt-0 shrink-0 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-zinc-400'>
                  {item.period}
                </span>
              </div>
              <p className='mt-1.5 text-sm text-slate-700 dark:text-zinc-300 leading-relaxed'>{item.detail}</p>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  )
}

export default Honors
