import { useState } from "react"
import { images } from "../data/images"
import type { ImageItem } from "../types"

function App() {
  const [query, setQuery] = useState<string>("")
  const [category, setCategory] = useState<string>("All")
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null)

  const categories: string[] = ["All", "Nature", "Architecture", "Tech"]

  const filteredImages: ImageItem[] = images.filter((img: ImageItem) => {
    const matchesCategory =
      category === "All" || img.category === category

    const matchesSearch =
      img.title.toLowerCase().includes(query.toLowerCase()) ||
      img.description?.toLowerCase().includes(query.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="max-w-7xl mx-auto p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        PixelFlow Gallery
      </h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search images..."
        className="w-full p-2 border rounded mb-4"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {/* Category Filter */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {categories.map((cat: string) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-1 rounded-full border transition ${
              category === cat
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

        {filteredImages.map((img: ImageItem) => (
          <div
            key={img.id}
            className="overflow-hidden rounded-lg cursor-pointer group"
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-full object-cover transition transform group-hover:scale-105 group-hover:brightness-90"
            />
          </div>
        ))}

      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

          <button
            className="absolute top-6 right-6 text-white text-xl"
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </button>

          <img
            src={selectedImage.url}
            alt={selectedImage.title}
            className="max-h-[90%] rounded-lg"
          />

        </div>
      )}

    </div>
  )
}

export default App