export function SkillBadge({ skill }: { skill: string }) {
  return (
    <span className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium">
      {skill}
    </span>
  )
}
