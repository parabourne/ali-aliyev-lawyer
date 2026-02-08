export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-32 px-6 bg-white text-gray-800 flex items-center"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* SOL — MƏTN */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-1">
            Əli Əliyev
          </h2>

          {/* VK NÖMRƏ */}
          <p className="text-sm text-gray-500 mb-6">
            Vəkillər Kollegiyası üzvü • VK-1254
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            Bakı şəhərində fəaliyyət göstərən hüquqşünas olaraq mülki, cinayət və
            biznes hüququ sahəsində peşəkar hüquqi yardım göstərirəm. Hər bir
            müştəriyə fərdi yanaşma, tam məxfilik və qanun çərçivəsində ən düzgün
            hüquqi həll yolları təqdim edirəm.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Məqsədim müştərilərin hüquqlarının qorunması və onların hüquqi
            məsələlərinin operativ və effektiv şəkildə həll edilməsidir.
          </p>
        </div>

        {/* SAĞ — STAT BLOKLAR */}
        <div className="grid grid-cols-2 gap-6 text-center">
          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <p className="text-2xl font-bold text-black">10+</p>
            <p className="text-sm text-gray-600 mt-2">İl Təcrübə</p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <p className="text-2xl font-bold text-black">500+</p>
            <p className="text-sm text-gray-600 mt-2">Uğurlu İş</p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <p className="text-2xl font-bold text-black">100%</p>
            <p className="text-sm text-gray-600 mt-2">Məxfilik</p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <p className="text-2xl font-bold text-black">24/7</p>
            <p className="text-sm text-gray-600 mt-2">Dəstək</p>
          </div>
        </div>

      </div>
    </section>
  );
}
