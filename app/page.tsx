export default function Home() {
  return (
    <main className="bg-gray-950 text-white min-h-screen">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-28 px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Pooja Bhandari
        </h1>

        <p className="text-xl md:text-2xl text-blue-400">
          Software Engineer
        </p>

        <p className="text-lg text-gray-300 mt-2">
          AI & Machine Learning Engineer
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition">
            Download Resume
          </button>

          <a
            href="https://github.com/YOUR_GITHUB_USERNAME"
            target="_blank"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/YOUR_LINKEDIN"
            target="_blank"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:your@email.com"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            Email
          </a>
        </div>
      </section>

      {/* About */}
      <section className="max-w-5xl mx-auto py-20 px-6">
        <h2 className="text-4xl font-bold mb-8">About Me</h2>

        <p className="text-gray-300 leading-8">
          I'm a Software Engineer with over 3 years of experience building
          enterprise applications, ERP/CRM systems, workflow automation, and
          AI-powered solutions. I hold an MSc in Artificial Intelligence &
          Machine Learning and enjoy creating scalable applications while
          exploring modern AI technologies.
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          {[
            "MSc AI & Machine Learning",
            "3+ Years Experience",
            "PHP",
            "Laravel",
            "Python",
            "AI",
            "AWS",
            "React",
          ].map((item) => (
            <span
              key={item}
              className="bg-blue-900 text-blue-200 px-4 py-2 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="bg-gray-900 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Skills</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-gray-800 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-400 mb-4">
                Frontend
              </h3>

              <ul className="space-y-2 text-gray-300">
                <li>React</li>
                <li>Next.js</li>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>Tailwind CSS</li>
              </ul>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-400 mb-4">
                Backend
              </h3>

              <ul className="space-y-2 text-gray-300">
                <li>PHP</li>
                <li>Laravel</li>
                <li>CodeIgniter</li>
                <li>REST APIs</li>
              </ul>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-400 mb-4">
                Database & Cloud
              </h3>

              <ul className="space-y-2 text-gray-300">
                <li>MySQL</li>
                <li>AWS</li>
              </ul>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-400 mb-4">
                AI & ML
              </h3>

              <ul className="space-y-2 text-gray-300">
                <li>Python</li>
                <li>TensorFlow</li>
                <li>OpenCV</li>
                <li>NLP</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-4xl font-bold mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {[1, 2, 3].map((project) => (
            <div
              key={project}
              className="bg-gray-900 rounded-xl overflow-hidden shadow-lg"
            >
              <div className="h-48 bg-gray-700 flex items-center justify-center">
                Project Image
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">
                  Project {project}
                </h3>

                <p className="text-gray-400 mb-4">
                  Replace this with a real project description explaining what
                  you built, the problem it solves, and your role.
                </p>

                <p className="text-blue-400 mb-6">
                  React • Next.js • Tailwind • MySQL
                </p>

                <div className="flex gap-4">
                  <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    GitHub
                  </button>

                  <button className="border border-white px-4 py-2 rounded-lg hover:bg-white hover:text-black transition">
                    Live Demo
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

    </main>
  );
}