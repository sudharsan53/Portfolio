import { motion } from 'framer-motion'

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const skillsData = [
    {
      category: 'Frontend',
      icon: '💻',
      skills: [
        { name: 'HTML', level: 95 },
        { name: 'CSS', level: 90 },
        { name: 'Bootstrap', level: 85 },
        { name: 'JavaScript', level: 88 },
        { name: 'React', level: 92 },
      ],
    },
    {
      category: 'Backend',
      icon: '🔧',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 85 },
      ],
    },
    {
      category: 'Database',
      icon: '🗄️',
      skills: [
        { name: 'MySQL', level: 80 },
        { name: 'MongoDB', level: 82 },
      ],
    },
    {
      category: 'Tools',
      icon: '⚙️',
      skills: [
        { name: 'MS Office', level: 80 },
        { name: 'Git & GitHub', level: 85 },
        { name: 'VS Code', level: 95 },
      ],
    },
  ]

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-slate-800 dark:to-slate-900 border-b border-gray-200 dark:border-slate-700/50">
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
              Skills &amp; <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Expertise</span>
            </h2>
            <motion.div
              variants={itemVariants}
              className="h-1.5 w-20 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
            ></motion.div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Proficient in modern web technologies and tools
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillsData.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={itemVariants}
                whileHover={{ translateY: -8 }}
                className="bg-white dark:bg-slate-900 p-10 rounded-2xl border border-gray-200 dark:border-slate-700 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="mb-8">
                  <div className="text-5xl mb-4">{category.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {category.category}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
                          {skill.name}
                        </span>
                        <span className="text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-full">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: skillIndex * 0.1 }}
                          className="h-2.5 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
