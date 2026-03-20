import { motion } from 'framer-motion'

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const projectsData = [
    {
      title: 'Aerie Associates',
      description: 'A professional construction company website showcasing their projects and services. Built with modern web technologies for optimal user experience.',
      technologies: ['React', 'Tailwind CSS', 'JavaScript'],
      link: 'https://aerieassociates.com',
      icon: '🏗️',
    },
    {
      title: 'Om Sri Infrastructure',
      description: 'Real estate infrastructure platform with detailed project showcases and business information. Features responsive design and smooth navigation.',
      technologies: ['React', 'CSS', 'JavaScript'],
      link: 'https://omsriinfrastructure.in',
      icon: '🏢',
    },
    {
      title: 'Sports Academy Management',
      description: 'Full-featured React application with role-based access control. Includes admin dashboard, coach management, and student portals with responsive UI.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      link: '#',
      icon: '⚽',
    },
  ]

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
            </h2>
            <motion.div
              variants={itemVariants}
              className="h-1.5 w-20 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
            ></motion.div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Showcase of my recent work and accomplishments
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projectsData.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ translateY: -12 }}
                className="group bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/15 transition-all duration-300 flex flex-col h-full"
              >
                {/* Project Header Bar */}
                <div className="h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                {/* Content */}
                <div className="p-10 flex flex-col flex-grow">
                  <div className="text-6xl mb-6 opacity-80 group-hover:opacity-100 transition-opacity">{project.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                    {project.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-8 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2.5 mb-8">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3.5 py-1.5 text-xs font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full border border-blue-200 dark:border-blue-800/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/40 transform hover:scale-105 transition-all duration-300 group/btn"
                  >
                    View Live
                    <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.658 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
