import React from 'react';
import ScholarIcon from '../icons/ScholarIcon';

const contactMethods = [
  {
    icon: 'bx bx-envelope',
    label: 'Email',
    value: 'nnfiha2000@gmail.com',
    href: 'mailto:nnfiha2000@gmail.com',
  },
  {
    icon: 'bx bx-envelope',
    label: 'Academic Email',
    value: 'fiha.stu2018@juniv.edu',
    href: 'mailto:fiha.stu2018@juniv.edu',
  },
  {
    icon: 'bx bx-map',
    label: 'Location',
    value: 'Dhaka, Bangladesh',
  },
];

const socials = [
  { icon: 'bx bxl-github', href: 'https://github.com/nn-fiha', label: 'GitHub' },
  { icon: 'bx bxl-linkedin', href: 'https://www.linkedin.com/in/nnfiha/', label: 'LinkedIn' },
  { icon: 'bx bxl-twitter', href: 'https://twitter.com/nn_fiha', label: 'Twitter' },
  { svg: true, href: 'https://scholar.google.com/citations?hl=en&user=EGe-L9cAAAAJ', label: 'Google Scholar' },
];

const Contact = () => {
  return (
    <section id='contact' className='p-8 mb-4 md:mb-8'>
      <div className='max-w-5xl mx-auto md:px-8'>
        <h2 className='text-2xl font-bold text-left dark:text-white mb-7'>Get in Touch</h2>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div className='border-t border-slate-200 dark:border-ink-line pt-10'>
          {/* stacks on phones; this project sets the sm breakpoint to 350px, so switch at md */}
          <div className='grid gap-10 md:grid-cols-2 md:gap-14 text-left'>
            {/* Left: what to write about, and the two actions */}
            <div>
              <p className='text-sm leading-relaxed text-slate-700 dark:text-zinc-300'>
                Email is the best way to reach me, whether it is about research, something you saw on this site, or
                testing and QA work. I usually reply within a day or two.
              </p>
              <div className='mt-7'>
                <div className='text-xs uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-3'>Find me on</div>
                <div className='flex gap-2'>
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={s.label}
                      className='w-9 h-9 inline-flex items-center justify-center rounded-md bg-slate-100 dark:bg-ink-raised text-slate-700 dark:text-zinc-300 hover:bg-slate-700 hover:text-white dark:hover:bg-zinc-200 dark:hover:text-zinc-900 transition-colors'
                    >
                      {s.svg ? <ScholarIcon /> : <i className={`${s.icon} text-lg`}></i>}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: contact methods */}
            <div>
              <div className='space-y-5'>
                {contactMethods.map((m) => {
                  const content = (
                    <div className='flex items-start gap-4 group'>
                      <div className='shrink-0 w-11 h-11 rounded-lg bg-slate-100 dark:bg-ink-raised flex items-center justify-center text-slate-700 dark:text-zinc-300 group-hover:bg-slate-700 group-hover:text-white dark:group-hover:bg-zinc-200 dark:group-hover:text-zinc-900 transition-colors'>
                        <i className={`${m.icon} text-xl`}></i>
                      </div>
                      <div className='min-w-0'>
                        <div className='text-xs uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-0.5'>{m.label}</div>
                        <div className='text-sm font-medium text-slate-800 dark:text-zinc-200 break-all'>{m.value}</div>
                      </div>
                    </div>
                  );
                  return m.href ? (
                    <a key={m.label} href={m.href} target={m.href.startsWith('mailto:') ? undefined : '_blank'} rel='noopener noreferrer' className='block'>
                      {content}
                    </a>
                  ) : (
                    <div key={m.label}>{content}</div>
                  );
                })}
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
