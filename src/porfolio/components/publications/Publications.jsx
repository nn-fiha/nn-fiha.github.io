import React, { useState } from 'react';

const BIBTEX = `@INPROCEEDINGS{10914454,
  author={Monira, Serajum and Fiha, Nurun Nahar and Moazzam, Md. Golam and Anwar, Md. Musfique},
  booktitle={2025 4th International Conference on Robotics, Electrical and Signal Processing Techniques (ICREST)},
  title={Deep Learning Based Bangladeshi Currency Coin Recognition},
  year={2025},
  pages={161-166},
  keywords={Accuracy;Shape;Face recognition;Visual impairment;Feature extraction;Robustness;Convolutional neural networks;Currencies;Standards;Testing;Visually Impaired;Currency Exchange;Coin Recognition;Convolutional Neural Networks;ResNet-50},
  doi={10.1109/ICREST63960.2025.10914454}
}`;

const publications = [
  {
    venue: "ICREST'25",
    // figure from the paper; coin-pipeline.jpg is the Faster R-CNN diagram if preferred
    image: 'coin-detection.jpg',
    title: 'Deep Learning Based Bangladeshi Currency Coin Recognition',
    href: 'https://ieeexplore.ieee.org/abstract/document/10914454',
    authors: ['Serajum Monira', 'Nurun Nahar Fiha', 'Md. Golam Moazzam', 'Md. Musfique Anwar'],
    me: 'Nurun Nahar Fiha',
    proceedings:
      'In 4th International Conference on Robotics, Electrical and Signal Processing Techniques (ICREST 2025), IEEE Xplore, pp. 161\u2013166',
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1109/ICREST63960.2025.10914454' },
    ],
    bibtex: BIBTEX,
  },
];

const linkClass =
  'inline-flex items-center px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide rounded border border-slate-300 dark:border-zinc-600 text-slate-700 dark:text-zinc-300 hover:bg-slate-900 hover:text-white hover:border-slate-900 dark:hover:bg-zinc-100 dark:hover:text-zinc-900 dark:hover:border-zinc-100 transition-colors';

const Publications = () => {
  const [citation, setCitation] = useState(null);

  return (
    <section id='publications' className='p-8 mb-4 md:mb-8'>
      <div className='max-w-5xl mx-auto md:px-8'>
        <h2 className='text-2xl font-bold text-left dark:text-white mb-7'>Publications</h2>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div className='border-t border-slate-200 dark:border-ink-line mb-10'></div>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div className='divide-y divide-slate-200 dark:divide-ink-line'>
          {/* stacks on phones; this project sets the sm breakpoint to 350px, so switch at md */}
          {publications.map((pub, idx) => (
            <div key={idx} className='py-8 first:pt-0 last:pb-0 text-left md:grid md:grid-cols-[112px_1fr] md:gap-8'>
              <div>
                <span className='inline-block px-3 py-1 rounded-md bg-blue-600 dark:bg-blue-500 text-white text-xs font-bold'>
                  {pub.venue}
                </span>
                {pub.image && (
                  <div className='mt-3 w-28 rounded-lg border border-slate-200 dark:border-ink-line bg-white dark:bg-ink-raised p-1.5 overflow-hidden'>
                    <img
                      src={process.env.PUBLIC_URL + '/images/' + pub.image}
                      alt={pub.title}
                      className='w-full object-contain'
                    />
                  </div>
                )}
              </div>

              <div className='mt-4 md:mt-0'>
                <h3 className='text-base md:text-lg font-semibold leading-snug'>
                  <a
                    href={pub.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-slate-900 dark:text-white hover:underline'
                  >
                    {pub.title}
                  </a>
                </h3>

                <p className='mt-1.5 text-sm text-slate-700 dark:text-zinc-300'>
                  {pub.authors.map((name, i) => (
                    <React.Fragment key={name}>
                      {i > 0 && ', '}
                      {name === pub.me ? <strong className='font-semibold text-slate-900 dark:text-white'>{name}</strong> : name}
                    </React.Fragment>
                  ))}
                </p>

                <p className='mt-1 text-sm italic text-slate-500 dark:text-zinc-400'>{pub.proceedings}</p>

                <div className='flex flex-wrap gap-2 mt-4'>
                  {pub.links.map((l) => (
                    <a key={l.label} href={l.href} target='_blank' rel='noopener noreferrer' className={linkClass}>
                      {l.label}
                    </a>
                  ))}
                  {pub.bibtex && (
                    <button type='button' onClick={() => setCitation(pub.bibtex)} className={linkClass}>
                      Bib
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {citation && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4'>
          <div className='bg-white dark:bg-ink-card rounded-lg shadow-lg max-w-4xl w-full p-6 relative'>
            <button
              onClick={() => setCitation(null)}
              className='absolute top-5 right-8 text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-white text-xl'
            >
              &times;
            </button>

            <h3 className='text-xl font-semibold mb-4 text-left dark:text-white'>Citation</h3>
            <div className='p-4 md:p-5 space-y-4 border-t dark:border-ink-line'>
              <p className='text-sm text-left leading-relaxed font-mono whitespace-pre-wrap bg-gray-50 dark:bg-ink-raised dark:text-zinc-200 p-4 rounded'>
                {citation}
              </p>
            </div>

            <div className='flex justify-end p-2 md:p-3 border-t border-gray-200 dark:border-ink-line rounded-b'>
              <button
                onClick={() => setCitation(null)}
                type='button'
                className='text-white bg-green-700 hover:bg-green-800 font-medium rounded-lg text-sm px-5 py-2'
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Publications;
