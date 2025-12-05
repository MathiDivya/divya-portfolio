const Skills = () => {
  const skills = [
    'Java',
    'C',
    'Python',
    'Machine Learning (ML)',
    'Natural Language Processing (NLP)',
    'Computer Vision (CV)',
    'Data Structures & Algorithms (DSA)',
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Skills
          </h2>
          <div className="w-24 h-1 bg-primary-light dark:bg-primary-dark mx-auto"></div>
        </div>

        {/* Skills Grid */}
        <div className="flex flex-wrap justify-center gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="px-8 py-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
            >
              <span className="text-lg text-gray-700 dark:text-gray-300 font-medium">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

