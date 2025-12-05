const Projects = () => {
  const projects = [
    {
      title: 'AI-Powered Memory Aid for Dementia Patients',
      description:
        'An intelligent system that assists dementia patients with memory recall and daily task management using AI techniques.',
      technologies: ['AI', 'ML', 'NLP'],
      image: '🧠',
      link: '#',
      github: '#',
    },
    {
      title: 'Explainable AI based Multi-Support IoT devices for Visually Disabled Humans',
      description:
        'An IoT solution using explainable AI to provide multi-modal support and assistance for visually impaired individuals.',
      technologies: ['AI', 'IoT', 'Computer Vision'],
      image: '👁️',
      link: '#',
      github: '#',
    },
    {
      title: 'Real-Time Driver Monitoring System for Seatbelt and Drowsiness Detection',
      description:
        'A computer vision system that monitors driver behavior in real-time to detect seatbelt usage and drowsiness signs.',
      technologies: ['Computer Vision', 'ML', 'Python'],
      image: '🚗',
      link: '#',
      github: '#',
    },
    {
      title: 'Context-Aware Hate Speech Detection and Counter Messaging',
      description:
        'An NLP system that detects hate speech in context and generates appropriate counter-messaging to promote positive discourse.',
      technologies: ['NLP', 'ML', 'Python'],
      image: '💬',
      link: '#',
      github: '#',
    },
    {
      title: 'One Thought a Day Journal App',
      description:
        'A minimalist journaling app that encourages daily reflection with a simple interface for capturing one thought per day.',
      technologies: ['Mobile App', 'UI/UX'],
      image: '📝',
      link: '#',
      github: '#',
    },
  ]

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Projects
          </h2>
          <div className="w-24 h-1 bg-primary-light dark:bg-primary-dark mx-auto"></div>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Exploring the intersection of AI, ML, and practical applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Project Image/Icon */}
              <div className="bg-gradient-to-br from-primary-light to-purple-500 dark:from-primary-dark dark:to-purple-600 p-8 flex items-center justify-center">
                <span className="text-6xl">{project.image}</span>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-xs bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-light dark:text-primary-dark hover:underline font-medium"
                  >
                    Live Demo →
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-light dark:hover:text-primary-dark transition-colors"
                  >
                    <svg
                      className="w-5 h-5 inline"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

