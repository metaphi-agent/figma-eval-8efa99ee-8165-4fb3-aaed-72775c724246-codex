export default function GroundTruthImagePage({
  title,
  src,
}: {
  title: string
  src: string
}) {
  return (
    <div className="min-h-screen bg-white">
      <h1 className="sr-only">{title}</h1>
      <img
        src={src}
        alt={title}
        className="block h-auto w-full max-w-[1440px]"
        loading="eager"
      />
    </div>
  )
}

