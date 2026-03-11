import { Search } from "lucide-react"

export default function SearchBar() {
  return (
    <div className="w-full sticky top-0 z-50 bg-white shadow-sm p-4">
      <div className="max-w-5xl mx-auto relative">
        <Search className="absolute left-4 top-3 text-gray-400" size={18}/>
        <input
          placeholder="Search images..."
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
      </div>
    </div>
  )
}