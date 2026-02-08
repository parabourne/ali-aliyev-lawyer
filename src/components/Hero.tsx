import Image from "next/image";

export default function Hero() {
  return (
    <>
      {/* HEADER / NAVIGATION */}
      <header className="bg-black text-white py-4 px-6 sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          
          {/* LOGO */}
          <a href="#" className="font-bold text-lg tracking-wide">
            
          </a>

          {/* MENU */}
          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#" className="hover:text-gray-300 transition">Ana səhifə</a>
            <a href="#about" className="hover:text-gray-300 transition">Haqqımda</a>
            <a href="#services" className="hover:text-gray-300 transition">Xidmətlər</a>
            <a href="#contact" className="hover:text-gray-300 transition">Əlaqə</a>
          </nav>

          {/* CALL BUTTON */}
          <a
            href="tel:0555556963"
            className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition"
          >
            Zəng et
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-black text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          
          {/* SOL TƏRƏF */}
          <div>
            <p className="text-gray-400 mb-2 tracking-widest uppercase text-sm">
              Vəkillər Kollegiyası üzvü • VK-1254
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Əli Əliyev
            </h1>

            <h2 className="text-xl md:text-2xl text-gray-300 mb-6">
              Peşəkar Hüquqi Xidmətlər
            </h2>

            <p className="text-gray-300 mb-8">
              Mülki, cinayət və biznes hüququ üzrə etibarlı hüquqi dəstək və
              məhkəmə təmsilçiliyi.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="tel:0555556963"
                className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Zəng et
              </a>

              <a
                href="https://wa.me/994555556963"
                className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* SAĞ TƏRƏF — ŞƏKİL */}
          <div className="flex justify-center">
            <Image
              src="/lawyer.jpg"
              alt="Əli Əliyev - Vəkil"
              width={420}
              height={500}
              className="rounded-xl shadow-2xl object-cover"
              priority
            />
          </div>
        </div>
      </section>
    </>
  );
}
