import { images } from "../data/images"
import ImageCard from "./ImageCard"

export default function MasonryGrid() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
        {images.map((img) => (
          <ImageCard key={img.id} image={img} />
        ))}
      </div>
    </div>
  )
}