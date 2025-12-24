export function ProjectCard({ 
  title, 
  description, 
  tech, 
  link 
}: { 
  title: string
  description: string
  tech: string[]
  link: string
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
      <h4 className="text-xl font-bold text-gray-900 mb-3">{title}</h4>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((t) => (
          <span key={t} className="text-xs bg-blue-100 text-primary px-3 py-1 rounded-full">
            {t}
          </span>
        ))}
      </div>
      <a 
        href={link} 
        className="text-primary font-semibold hover:underline"
      >
        View Project →
      </a>
    </div>
  )
}
