import { motion } from 'framer-motion'

export default function About() {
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

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Title */}
          <motion.h2
            variants={itemVariants}
            className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4 text-center"
          >
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </motion.h2>
          
          <motion.div
            variants={itemVariants}
            className="h-1.5 w-20 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-16 rounded-full"
          ></motion.div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <motion.div variants={itemVariants}>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8 font-light">
                I'm a passionate Full Stack Developer with expertise in modern web technologies. Currently pursuing advanced studies in software development, I have hands-on experience building responsive web applications and working with dynamic teams.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-light">
                With a background in both frontend and backend development, I enjoy creating seamless user experiences while writing clean, maintainable code. I believe in continuous learning and staying updated with the latest industry trends.
              </p>
            </motion.div>

            {/* Career Objective */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-750 p-10 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
                <span className="text-3xl">🎯</span>
                Career Objective
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed font-light">
                Seeking a Software Engineer position in a dynamic organization where I can utilize my technical skills, contribute to the company's growth, and enhance my knowledge through challenging projects and collaborative work.
              </p>
            </motion.div>
          </div>

          {/* Quick Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: 'Projects', value: '5+', icon: '📁' },
              { label: 'Experience', value: '1+', icon: '⚡' },
              { label: 'Technologies', value: '8+', icon: '🛠️' },
              { label: 'Dedication', value: '100%', icon: '💯' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ translateY: -8 }}
                className="text-center p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-750 rounded-2xl border border-gray-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
