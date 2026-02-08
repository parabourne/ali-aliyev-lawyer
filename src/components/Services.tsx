const services = [
  {
    title: "Mülki işlər",
    desc: "Mülki mübahisələr, əmlak məsələləri və hüquqi mübahisələrin məhkəmə qaydasında həlli.",
  },
  {
    title: "Cinayət işləri",
    desc: "Cinayət işləri üzrə müdafiə, hüquqların qorunması və məhkəmə təmsilçiliyi.",
  },
  {
    title: "Ailə hüququ",
    desc: "Boşanma, aliment, qəyyumluq və ailə mübahisələrinin hüquqi həlli.",
  },
  {
    title: "Biznes hüququ",
    desc: "Şirkətlər üçün hüquqi dəstək, sənədlərin hazırlanması və hüquqi risklərin azaldılması.",
  },
  {
    title: "Müqavilələrin hazırlanması",
    desc: "Hüquqi cəhətdən düzgün və təhlükəsiz müqavilələrin tərtibi və yoxlanılması.",
  },
  {
    title: "Məhkəmə təmsilçiliyi",
    desc: "Müxtəlif instansiyalı məhkəmələrdə müştərinin maraqlarının peşəkar müdafiəsi.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-100 py-24 px-6 text-gray-800">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold">Xidmətlər</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((item, i) => (
          <div
            key={i}
            className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
