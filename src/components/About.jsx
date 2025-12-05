const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary-light dark:bg-primary-dark mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Text Content */}
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed text-center">
            Mathi Naga Sai Divya is a tech student passionate about artificial intelligence, machine learning, 
            natural language processing, and computer vision. She focuses on building practical AI systems 
            that solve real-world problems and create meaningful impact.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About

