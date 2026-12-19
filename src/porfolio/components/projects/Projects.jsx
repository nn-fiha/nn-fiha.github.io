import React from 'react'

const projects = [
  {
    title: 'Cyber Bullying Detection using Machine Learning',
    image: 'cyber.jpg',
    stack: ['Python', 'NumPy', 'Pandas', 'scikit-learn', 'NLTK', 'Matplotlib', 'Seaborn', 'Jupyter'],
    description:
      'Classified Bengali social media posts into 3 classes (Non-Bullying, Bullying, Crime) by training machine learning models on an annotated dataset, with an NLTK preprocessing pipeline covering tokenization, stemming and stopword removal, and TF-IDF features.',
    github: 'https://github.com/SM2142/Cyber-Bullying-Detection-on-Scocial-Media-Plaform-Using-Machine-Learning',
  },
  {
    title: 'Konta Niben \u2013 an E-commerce System',
    image: 'kontaNiben.png',
    stack: ['MERN', 'Tailwind CSS', 'Jest', 'GitHub Actions'],
    description:
      'Konta Niben is a user-friendly platform for selling products directly to customers. Developed as a full-stack e-commerce application following Agile/SDLC practices across 2 sprints, with JSDoc documentation, Jest unit tests, and CI via GitHub Actions.',
    github: 'https://github.com/SQA-PROJECT-1/Konta-Niben',
  },
  {
    title: 'OBE-Based Result Management System',
    image: 'OBE.png',
    stack: ['Python', 'Django', 'Bootstrap', 'SQLite'],
    description:
      'OBE introduces an Outcome-Based Education (OBE) result management system for streamlined and effective academic assessment and reporting. It not only rectifies the deficiencies of conventional systems but also incorporates additional features for enhanced functionality.',
    github: 'https://github.com/whomping-willow/OBE',
  },
  {
    title: 'IoT Based Plant Watering System',
    image: 'iot-circuit.png',
    stack: ['Arduino C++', 'NodeMCU ESP8266', 'Blynk', 'DHT11'],
    description:
      'Connected a soil moisture sensor and water pump to a NodeMCU ESP8266 that streams readings to the Blynk cloud, so soil moisture, temperature and humidity can be checked from a phone, with alerts when soil goes too dry or too wet and remote control of the pump.',
    github: 'https://github.com/nn-fiha/iot-plant-watering-system',
  },
  {
    title: 'JU CSE Routinery',
    image: 'routinery.png',
    stack: ['Java', 'Android SDK', 'SQLite'],
    description:
      'Class routines in the department were shared as static files, which made it hard for students to find their schedule for the day or notice changes. JU CSE Routinery puts the routine in one app: students can check their daily and full routines by batch, and admins can add or update classes directly.',
    github: 'https://github.com/nn-fiha/JU-CSE-ROUTINARY',
  },
  {
    title: 'BoiPoka',
    image: 'boipoka-library.jpg',
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    description:
      'BoiPoka is a bookshelf for every book you have read. Readers sign up, put books on their wooden shelf, and keep a journal for each one: status, rating, how it felt, their thoughts and the lines they loved. Shelves are public by default, so readers can browse each other\'s shelves and see what others felt about a book.',
    github: 'https://github.com/nn-fiha/BoiPoka',
    demo: 'https://boi-poka.vercel.app/',
  },
  // Hidden for now
  // {
  //   title: 'Cineflix',
  //   image: 'cineflix1.png',
  //   stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
  //   description:
  //     'Cineflix is a frontend video rendering site, built while learning JavaScript and Tailwind CSS.',
  //   demo: 'https://cineflix-fiha.netlify.app/',
  // },
]

// underline the label only; the rotated arrow would otherwise be struck through
const linkClass =
  'group inline-flex items-center gap-0.5 text-sm font-medium text-blue-600 dark:text-blue-400'

const Projects = () => {
  return (
    <section id='projects' className='p-8 mb-4 md:mb-8'>
      <div className='max-w-5xl mx-auto md:px-8'>
        <h2 className='text-2xl font-bold text-left dark:text-white mb-7'>Projects</h2>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div className='border-t border-slate-200 dark:border-ink-line mb-10'></div>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div className='divide-y divide-slate-200 dark:divide-ink-line'>
          {/* stacks on phones; this project sets the sm breakpoint to 350px, so switch at md */}
          {/* on phones the thumbnail sits beside the title and the text spans both columns below */}
          {projects.map((p) => (
            <div key={p.title} className='py-7 first:pt-0 last:pb-0 text-left grid grid-cols-[88px_1fr] gap-x-4 md:grid-cols-[112px_1fr] md:gap-x-8'>
              {/* spans both rows from md up so a tall thumbnail does not stretch the title row */}
              <div className='md:row-span-2'>
                <div className='w-[88px] md:w-28 rounded-lg border border-slate-200 dark:border-ink-line bg-white dark:bg-ink-raised p-1.5 overflow-hidden'>
                  <img
                    src={process.env.PUBLIC_URL + '/images/' + p.image}
                    alt={p.title}
                    className='w-full object-contain'
                  />
                </div>
              </div>

              <div>
                <div className='md:flex md:items-start md:justify-between md:gap-4'>
                  <h3 className='text-base md:text-lg font-semibold leading-snug text-slate-900 dark:text-white'>
                    {p.title}
                  </h3>
                  <div className='flex shrink-0 gap-4 mt-1.5 md:mt-0 md:pt-0.5'>
                    {p.github && (
                      <a href={p.github} target='_blank' rel='noopener noreferrer' className={linkClass}>
                        <span className='group-hover:underline'>GitHub</span>
                        <i className='bx bx-up-arrow-alt rotate-45 text-sm'></i>
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target='_blank' rel='noopener noreferrer' className={linkClass}>
                        <span className='group-hover:underline'>Live Demo</span>
                        <i className='bx bx-up-arrow-alt rotate-45 text-sm'></i>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* chips and description get the full width on phones */}
              <div className='col-span-2 md:col-span-1 md:col-start-2 mt-3 md:mt-0'>
                {p.stack && (
                  <div className='flex flex-wrap gap-1.5 mt-2'>
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className='text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 dark:bg-ink-raised dark:text-zinc-300'
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {p.description && (
                  <p className='mt-3 text-sm leading-relaxed text-slate-700 dark:text-zinc-300'>{p.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
