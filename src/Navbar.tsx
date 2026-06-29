function Navbar() {
    return (
      <nav className="flex justify-between items-center px-80 py-4 bg-gray-900">
        <span className="text-white font-bold text-lg">Subu</span>
        <div className="flex gap-6">
          <a href="#" className="text-gray-300 hover:text-white transition">Work</a>
          <a href="#" className="text-gray-300 hover:text-white transition">About</a>
          <a href="#" className="text-gray-300 hover:text-white transition">Contact</a>
        </div>
      </nav>
    )
  }
  
  export default Navbar