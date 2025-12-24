import Link from 'next/link'
import { ProjectCard } from './components/ProjectCard'
import { SkillBadge } from './components/SkillBadge'

export default function Home() {
  const skills = [
    'Next.js', 'Node.js', 'Google Cloud (GCP)', 'Firebase', 'Supabase', 
    'AWS', 'PostgreSQL', 'Docker', 'n8n', 'AI Automation', 'WordPress'
  ]

  const projects = [
    {
      title: 'AI Knowledge Engine',
      description: 'Built internal knowledge base using Google NotebookLM and Gemini, reducing information retrieval time by 50%',
      tech: ['GCP', 'Gemini', 'n8n', 'Firebase'],
      link: '#'
    },
    {
      title: 'Automated Lead Management',
      description: 'Connected landing pages, WordPress forms and SuiteDash CRM using n8n to automate lead capture',
      tech: ['n8n', 'WordPress', 'SuiteDash', 'Webhooks'],
      link: '#'
    },
    {
      title: 'Next.js + Supabase Dashboard',
      description: 'Admin dashboard with real-time analytics, role-based access control and project management',
      tech: ['Next.js', 'Supabase', 'PostgreSQL', 'Vercel'],
      link: '#'
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-primary">A. Raghul</h1>
          <div className="flex gap-6">
            <Link href="#about" className="hover:text-primary transition">About</Link>
            <Link href="#projects" className="hover:text-primary transition">Projects</Link>
            <Link href="#experience" className="hover:text-primary transition">Experience</Link>
            <Link href="/contact" className="hover:text-primary transition">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Full Stack & AI Automation Developer
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              Building cloud-native applications with <span className="text-primary font-semibold">Google Cloud, Firebase, Supabase</span> and <span className="text-primary font-semibold">Next.js</span>. 
              Specializing in AI-driven automation and scalable web solutions.
            </p>
            <div className="flex gap-4">
              <Link 
                href="/contact" 
                className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-secondary transition"
              >
                Get in Touch
              </Link>
              <Link 
                href="#projects" 
                className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-white transition"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Core Skills</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {skills.map((skill) => (
              <SkillBadge key={skill} skill={skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Featured Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Experience</h3>

          <div className="space-y-8">
            <div className="border-l-4 border-primary pl-6">
              <h4 className="text-xl font-bold text-gray-900">Software Developer</h4>
              <p className="text-primary font-semibold">Indo FrenchTech Technology Pvt Ltd</p>
              <p className="text-gray-600 mb-3">Recent | Puducherry, India</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Deployed GCP + Firebase + Supabase microservices, improving data sync by 30%</li>
                <li>Built AI automation workflows with n8n and Google Gemini</li>
                <li>Developed Next.js + Supabase admin dashboard with real-time analytics</li>
              </ul>
            </div>

            <div className="border-l-4 border-primary pl-6">
              <h4 className="text-xl font-bold text-gray-900">Full Stack Developer</h4>
              <p className="text-primary font-semibold">Aastrazen Technologies Pvt Ltd</p>
              <p className="text-gray-600 mb-3">Previous</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Built Node.js backend services with Firebase and PostgreSQL</li>
                <li>Migrated landing pages to Next.js, improving conversion by 15-20%</li>
                <li>Integrated WordPress with SuiteDash CRM for automated lead capture</li>
              </ul>
            </div>

            <div className="border-l-4 border-primary pl-6">
              <h4 className="text-xl font-bold text-gray-900">Junior Developer</h4>
              <p className="text-primary font-semibold">Redcloud Soft Solutions Pvt Ltd</p>
              <p className="text-gray-600 mb-3">Early Career</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Built client portals with SuiteDash CRM integration</li>
                <li>Deployed containerized applications using Docker</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-primary text-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-4">© 2024 A. Raghul. All rights reserved.</p>
          <div className="flex gap-6 justify-center">
            <a href="mailto:raghulwiz46@gmail.com" className="hover:underline">Email</a>
            <a href="https://linkedin.com/in/yourprofile" className="hover:underline">LinkedIn</a>
            <a href="https://github.com/yourprofile" className="hover:underline">GitHub</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
