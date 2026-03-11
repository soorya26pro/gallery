import { type ImageItem } from "../types"

type Props = {
  image: ImageItem
}

export default function ImageCard({ image }: Props) {
  return (
    <div className="mb-4 break-inside-avoid">
      <img
        src={image.url}
        alt={image.title}
        className="w-full rounded-lg hover:scale-105 transition"
      />
    </div>
  )
}