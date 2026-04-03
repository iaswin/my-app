export default function App() {
  return (
    <div>
      <div
        className="h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/img/hero.png')" }}
      >
        <div className="flex flex-col items-center justify-center h-full text-white text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Pure from Coorg
          </h1>

          <p className="mb-6 text-sm sm:text-base md:text-lg max-w-xl">
            Experience authentic organic products from heart of nature
          </p>

          <button className="bg-green-600 px-5 sm:px-6 py-2 rounded-full hover:bg-green-700 transition">
            Explore Products
          </button>
        </div>
      </div>

      <section className="py-12 sm:py-16 bg-gray-100 px-4">
        <div className="max-w-6xl mx-auto text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-green-700">
            Featured Products
          </h2>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            Explore our range of pure and natural products
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow overflow-hidden text-center hover:shadow-lg transition"
            >
              <div className="w-full aspect-square bg-gray-50 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-contain object-center sm:object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              <div className="p-4">
                <h3 className="text-green-700 font-bold text-lg">
                  {item.name}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Pure and natural, rich in flavour and nutrition.
                </p>

                <button className="bg-green-700 text-white px-4 py-1 rounded-full text-sm hover:bg-green-800 transition">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="py-16 sm:py-20 bg-cover bg-center relative px-4"
        style={{ backgroundImage: "url('/img/about1.png')" }}
      >
        <div className="absolute inset-0 bg-white/60"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="w-full">
            <img
              src="/img/about2.png"
              alt="About Coorg"
              className="w-full h-64 sm:h-80 md:h-full object-contain md:object-cover rounded-lg shadow-lg"
            />
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-green-700 font-kalam text-2xl sm:text-3xl font-bold mb-4">
              About Coorg Collection
            </h2>

            <p className="text-gray-700 mb-3 font-kalam text-sm sm:text-base">
              Coorg Collection brings you the finest organic products sourced
              directly from the lush greenery of Coorg.
            </p>

            <p className="text-gray-700 font-kalam text-sm sm:text-base">
              Our mission is to deliver purity, trust, and freshness in every
              jar and packet.
            </p>
          </div>
        </div>
      </section>

      <footer className="text-center py-4 sm:py-6 bg-white text-black text-sm sm:text-base">
        Coorg Collection © 2026
      </footer>
    </div>
  );
}

const products = [
  { name: "Ghee", img: "/img/ghee.png" },
  { name: "Coconut Oil", img: "/img/coconut.png" },
  { name: "Honey", img: "/img/honey.png" },
  { name: "Spices", img: "/img/spices.png" },
  { name: "Coffee", img: "/img/cofee.png" },
];
