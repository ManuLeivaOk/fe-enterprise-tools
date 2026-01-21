'use client'
interface PagesTitleProps {
  title: string
  subtitle: string
}

export const PagesTitle = ({ title, subtitle }: PagesTitleProps) => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
      <p className="text-slate-500">{subtitle}</p>
    </div>
  )
}
