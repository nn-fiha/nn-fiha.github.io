import React from 'react'

const skillCategories = [
  {
    title: 'Languages',
    icon: 'bx bx-code-alt',
    skills: ['Python', 'C++', 'C', 'Java', 'JavaScript', 'SQL'],
  },
  {
    title: 'ML / AI',
    icon: 'bx bx-brain',
    skills: ['PyTorch', 'scikit-learn', 'OpenCV', 'NLTK', 'Hugging Face Transformers', 'NumPy', 'Pandas', 'Matplotlib'],
  },
  {
    title: 'Web Development',
    icon: 'bx bx-globe',
    skills: ['React', 'Django', 'Node.js', 'REST APIs', 'HTML5', 'CSS3', 'Bootstrap 5', 'Tailwind CSS'],
  },
  {
    title: 'Testing & Automation',
    icon: 'bx bx-test-tube',
    skills: ['Playwright', 'Cypress', 'API & security testing', 'Postman', 'Qase'],
  },
  {
    title: 'Databases',
    icon: 'bx bx-data',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Tools & Platforms',
    icon: 'bx bx-wrench',
    skills: ['Git & GitHub', 'Linux', 'LaTeX', 'VS Code', 'Azure Boards', 'Jira', 'Trello', 'Slack'],
  },
]

const Skills = () => {
  return (
    <section id='skills' className='p-8 mb-4 md:mb-8'>
      <div className='max-w-5xl mx-auto md:px-8'>
        <h2 className='text-2xl font-bold text-left dark:text-white mb-7'>Skills &amp; Technologies</h2>
      </div>

      <div className='max-w-5xl mx-auto md:px-8'>
        <div className='border-t border-slate-200 dark:border-ink-line mb-10'></div>
      </div>

      <div className='max-w-5xl mx-auto md:px-8 grid gap-8 md:gap-x-12 md:grid-cols-2 text-left'>
        {skillCategories.map((cat) => (
          <div key={cat.title}>
            <h3 className='flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-white'>
              <i className={`${cat.icon} text-base`}></i>
              {cat.title}
            </h3>

            <div className='flex flex-wrap gap-2 mt-3'>
              {cat.skills.map((s) => (
                <span
                  key={s}
                  className='text-xs font-medium px-2.5 py-1 rounded bg-slate-100 text-slate-700 dark:bg-ink-raised dark:text-zinc-300'
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
