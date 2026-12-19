import React from 'react'

const experiences = [
  {
    role: 'SQA Engineer',
    company: 'Zelf AI',
    companyUrl: 'https://www.hellozelf.com/',
    location: 'Brooklyn, New York, USA',
    remote: true,
    period: 'Dec 2024 – Present',
    current: true,
    logo: process.env.PUBLIC_URL + '/images/zelflogo-Cv6SuQ3l.png',
    bullets: [
      { label: 'AI output evaluation', text: 'Evaluate production AI features including brand detection, transcription, summarisation, sentiment and safety vetting against real content rather than response shape alone, using decoy inputs to measure false positives and logging false negatives with timestamps.' },
      { label: 'NLP system auditing', text: 'Audit translation, sentiment and summarisation across platforms and languages, tracing failures through cloud logs, database queries and API calls to isolate underlying causes and prevent recurrence.' },
      { label: 'Cross-language SDK testing', text: 'Design and run functional and security suites for a public API across seven official SDKs in Python, TypeScript, Go, Rust, Ruby, C# and Java, comparing each against the OpenAPI specification and reporting divergences in behaviour, types and error handling.' },
      { label: 'Security testing', text: 'Test authentication and integrity paths including key scoping and revocation, cross-tenant access, signed URL expiry and tampering, webhook signature verification and checksum validation on delivered artefacts.' },
      { label: 'Testing, coverage and automation', text: 'Run functional, regression, smoke, sanity and user acceptance testing, maintain a daily Playwright suite in CI, and run a weekly pairwise covering array across search parameters to measure coverage and latency.' },
    ],
  },
  {
    role: 'Junior SQA Engineer',
    company: 'Dynamic Solution Innovators (DSi)',
    companyUrl: 'https://www.dsinnovators.com/',
    location: 'Dhaka, Bangladesh',
    period: 'April 2024 – Dec 2024',
    logo: 'https://www.openrefactory.com/wp-content/uploads/2020/01/DSI-Logo-1.png',
    project: 'KeyPleaz — a USA-based app connecting Real Estate Agents instantly.',
    bullets: [
      'Conducted functional, regression, sanity, smoke, and user acceptance testing.',
      'Reported and tracked bugs using Microsoft Azure Board.',
      'Developed and managed test cases in Qase.',
      'Assisted PM & BA with writing, reviewing, and providing feedback on user stories, coordinating with developers for project alignment.',
    ],
  },
]

const Experience = () => {
  return (
    <section id='experience' className='p-8 mb-4 md:mb-8'>
      <div className='max-w-5xl mx-auto md:px-8'>
        <h2 className='text-2xl font-bold text-left dark:text-white mb-7'>Work Experience</h2>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div className='border-t border-slate-200 dark:border-ink-line mb-10'></div>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div className='divide-y divide-slate-200 dark:divide-ink-line'>
          {/* stacks on phones; this project sets the sm breakpoint to 350px, so switch at md */}
          {experiences.map((exp, idx) => (
            <div key={idx} className='py-8 first:pt-0 last:pb-0 text-left md:grid md:grid-cols-[200px_1fr] md:gap-10'>
              {/* logo sits beside the dates on phones, above them from md up */}
              <div className='flex items-center gap-3 md:block'>
                {exp.logo && (
                  <div className='shrink-0 w-11 h-11 md:mb-3 rounded-md bg-white dark:bg-ink-raised border border-slate-100 dark:border-ink-line flex items-center justify-center p-1.5 overflow-hidden'>
                    <img src={exp.logo} alt={exp.company} className='max-w-full max-h-full object-contain' />
                  </div>
                )}
                <div className='min-w-0'>
                  <p className='text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400'>{exp.period}</p>
                  <p className='mt-1 md:mt-1.5 text-[13px] text-slate-500 dark:text-zinc-400'>
                    {exp.location}{exp.remote && ' (remote)'}
                  </p>
                </div>
              </div>

              <div className='mt-4 md:mt-0'>
                <h3 className='text-lg font-bold leading-snug text-slate-900 dark:text-white'>
                  <a href={exp.companyUrl} target='_blank' rel='noopener noreferrer' className='hover:underline'>
                    {exp.company}
                  </a>
                </h3>
                <p className='mt-1 text-sm text-slate-500 dark:text-zinc-400'>{exp.role}</p>

                <ul className='mt-4 space-y-3'>
                  {exp.bullets.map((b, i) => (
                    <li key={i} className='flex gap-3'>
                      <span className='shrink-0 w-1 h-1 rounded-full bg-slate-400 dark:bg-zinc-600 mt-[9px]'></span>
                      <span className='text-sm leading-relaxed text-slate-700 dark:text-zinc-300'>
                        {b.label ? (
                          <>
                            <strong className='font-semibold text-slate-900 dark:text-white'>{b.label}:</strong> {b.text}
                          </>
                        ) : (
                          b
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                {exp.project && (
                  <p className='mt-4 text-[13px] text-slate-500 dark:text-zinc-400'>
                    <span className='font-semibold text-slate-700 dark:text-zinc-200'>Key project: </span>
                    {exp.project}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
