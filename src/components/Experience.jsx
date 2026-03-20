import { motion } from 'framer-motion'

export default function Experience() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  const experiences = [
    {
      title: 'Web Developer Intern',
      company: 'Webers Ink ITArchitects',
      duration: 'January 2024 – June 2024',
      location: 'India',
      achievements: [
        'Developed responsive web interfaces using React and modern CSS',
        'Fixed bugs and identified performance bottlenecks',
        'Improved website performance by 40% through optimization',
        'Collaborated with senior developers in Agile environment',
      ],
    },
    {
      title: 'React Developer',
      company: 'Sports Academy Management Project',
      duration: 'Academic Project',
      location: 'Personal Project',
      achievements: [
        'Built full-featured React application with role-based access',
        'Implemented Admin, Coach, and Student interfaces',
        'Created responsive UI components and layouts',
        'Integrated backend APIs with frontend application',
      ],
    },
  ]

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Professional <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Experience</span>
            </h2>
            <motion.div
              variants={itemVariants}
              className="h-1.5 w-20 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
            ></motion.div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Journey of growth and learning in the tech industry
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline Container */}
                <div className="flex gap-0 md:gap-8">
                  {/* Timeline Line and Dot */}
                  <div className="flex flex-col items-center">
                    {/* Dot */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      className="w-5 h-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-slate-900 z-10 mt-2 flex-shrink-0"
                    ></motion.div>

                    {/* Line connecting to next item */}
                    {index !== experiences.length - 1 && (
                      <div className="w-1 h-24 bg-gradient-to-b from-blue-600 to-purple-600 mt-4"></div>
                    )}
                  </div>

                  {/* Content Card */}
                  <div className="flex-grow pb-8">
                    <motion.div
                      whileHover={{ translateY: -8 }}
                      className="bg-gradient-to-br from-gray-50 to-white dark:from-slate-800 dark:to-slate-750 p-10 rounded-2xl border-2 border-gray-200 dark:border-slate-700 hover:shadow-xl hover:shadow-blue-500/15 transition-all duration-300"
                    >
                      {/* Header */}
                      <div className="mb-8">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                            {exp.title}
                          </h3>
                          <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent px-4 py-1 border border-blue-200 dark:border-blue-900/50 rounded-full w-fit">
                            {exp.duration}
                          </span>
                        </div>

                        <div className="flex flex-col md:flex-row gap-4">
                          <span className="font-semibold text-blue-600 dark:text-blue-400 inline-flex items-center gap-2 text-lg">
                            <span>🏢</span> {exp.company}
                          </span>
                          <span className="text-gray-600 dark:text-gray-400 inline-flex items-center gap-2">
                            <span>📍</span> {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Achievements */}
                      <ul className="space-y-4">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li
                            key={achIndex}
                            className="flex gap-4 text-gray-700 dark:text-gray-300"
                          >
                            <span className="text-blue-600 dark:text-blue-400 font-bold flex-shrink-0 text-xl leading-none">
                              ✓
                            </span>
                            <span className="text-base leading-relaxed">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
