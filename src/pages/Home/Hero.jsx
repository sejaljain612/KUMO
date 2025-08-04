export default function Hero() {
    return (
        <>
            <section
                className="bg-cover bg-center object-cover bg-no-repeat flex items-center px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-20 md:py-24 min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[800px]"
                style={{ backgroundImage: "url('assets/img/banner1.png')" }}
            >
                <div className="max-w-4xl text-left  p-8 ">
                    <p className="text-md text-red-600 font-medium">Winter Collection</p>
                    <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight font-dm">
                        New Winter <br /> Collections 2025
                    </h1>
                    <p className="italic text-[#333c56] text-xl mt-2 font-ks">There's nothing like trend</p>

                    <button className="mt-6 inline-flex items-center px-6 py-3 border border-gray-900 text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition">
                        Shop Now <span className="ml-2 text-xl">→</span>
                    </button>
                </div>
            </section>


        </>

    )
}