export default function PageHeader({ title, description }) {
  return (
    <div className="border-b border-[#48232F] pb-5">
      <div className="space-y-1.5">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#FFF1F2] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="max-w-2xl text-sm leading-relaxed text-[#A99AA0]">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
