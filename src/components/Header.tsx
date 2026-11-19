

function Header() {
  return (
   <header className="h-14 bg-white px-8 border-b border-gray-200 flex items-center">
<div className="flex items-center gap-2 text-xs font-medium">
        <span className="text-gray-400 hover:text-gray-600 cursor-pointer">Workspace</span>
        <span className="text-gray-300">/</span>
        <span className="text-gray-400 hover:text-gray-600 cursor-pointer">Projects</span>
        <span className="text-gray-300">/</span>
        <span className="text-gray-800 font-semibold">Website Redesign</span>
      </div>
   </header>
  )
}

export default Header
