const Hero = () => {
    return (
        <div>
            <div className="px-4 sm:px-10 py-6">
                <div className="max-w-screen-xl max-lg:max-w-3xl mx-auto">
                    <div className="grid lg:grid-cols-2 items-center gap-x-12 gap-y-16">
                        <div className="max-lg:text-center">
                            <h1 className="md:text-5xl text-4xl !leading-tight font-bold text-slate-900 mb-6">Building Scalable Digital Solutions for Modern Businesses</h1>
                            <p className="text-base text-slate-600 leading-relaxed">At Expandot Technologies, we design and develop high-performance software solutions that help businesses grow, innovate, and stay competitive. From custom web and mobile applications to enterprise-grade systems, we combine strategy, technology, and execution to deliver measurable results.</p>

                            <div className="mt-12 flex flex-wrap max-lg:justify-center gap-4">
                                <a href="javascript:void(0);" className="px-6 py-3 text-base font-semibold text-white border border-orange-600 bg-orange-600 hover:bg-orange-700 rounded-full transition-all focus:outline-none">Start Your Project</a>
                            </div>
                        </div>
                        <div className="w-full aspect-[12/9]">
                            <img src="https://readymadeui.com/images/ai-img1.webp" className="w-full h-full object-cover rounded-lg shadow-xl" alt="hero-img" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Hero