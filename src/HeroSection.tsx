function HeroSection() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
            <p className ="text-pur-400 text-sm font-medium tracking-widest uppercase"> Available for work</p>
            <h1 className="text-6xl font-bold mb-6">
                Subash Rijal
            </h1>
            <p className=" text-xl text-gray-400 mb-7 mac-w-xl">
                I design, develop and automate Ai powered products Based in Pokhara.
            
            </p>
            <div className="flex gap-4">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-medium transition">
                    view my work
                </button>
                <button className="border border-x-gray-600 hover:border-purple-700  hover:text-white px-8 py-3 rounded-lg font-medium transition">
                    Contact me
                </button>
            </div>
        </div>
    )
}

export default HeroSection
