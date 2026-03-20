import { motion } from 'framer-motion'

export default function Education() {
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

  const educationData = [
    {
      degree: 'Master of Computer Applications (MCA)',
      percentage: '70%',
      year: '2024',
      icon: '🎓',
      status: 'Completed',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      percentage: '83%',
      year: '2022',
      icon: '📚',
      status: 'Completed',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      percentage: '56%',
      year: '2019',
      icon: '✏️',
      status: 'Completed',
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC)',
      percentage: '66%',
      year: '2017',
      icon: '🏫',
      status: 'Completed',
    },
  ]

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700/50">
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
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Education</span>
            </h2>
            <motion.div
              variants={itemVariants}
              className="h-1.5 w-20 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
            ></motion.div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Academic journey and qualifications
            </p>
          </motion.div>

          {/* Education Timeline */}
          <div className="space-y-6">
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 12 }}
                className="relative"
              >
                <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 dark:from-slate-800 dark:via-slate-750 dark:to-slate-700 border border-gray-200 dark:border-slate-700 rounded-2xl p-8 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
                >
                  <div className="flex gap-8 items-start md:items-center flex-col md:flex-row">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="text-6xl">{edu.icon}</div>
                    </div>

                    {/* Content */}
                    <div className="flex-grow">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                            {edu.degree}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                            <span>📅</span> Completed in {edu.year}
                          </p>
                        </div>

                        {/* Score Badge */}
                        <div className="flex items-center gap-8 flex-row">
                          <div className="text-center">
                            <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                              {edu.percentage}
                            </div>
                            <div className="text-sm font-semibold text-gray-600 dark:text-gray-400 mt-2">
                              {edu.status}
                            </div>
                          </div>

                          {/* Score Visualization */}
                          <div className="relative w-20 h-20 flex-shrink-0">
                            <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                              <circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                className="text-gray-300 dark:text-slate-600"
                              />
                              <motion.circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                stroke="url(#gradient)"
                                strokeWidth="3"
                                strokeDasharray={`${(parseInt(edu.percentage) / 100) * 282.7} 282.7`}
                                initial={{ strokeDasharray: '0 282.7' }}
                                whileInView={{
                                  strokeDasharray: `${(parseInt(edu.percentage) / 100) * 282.7} 282.7`,
                                }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, ease: 'easeOut' }}
                                strokeLinecap="round"
                              />
                              <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#2563eb" />
                                  <stop offset="100%" stopColor="#9333ea" />
                                </linearGradient>
                              </defs>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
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
