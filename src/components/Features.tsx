const features = [
  {
    title: "Fərdi yanaşma",
    desc: "Hər bir müştərinin işi ayrıca qiymətləndirilir və ən uyğun hüquqi strategiya hazırlanır.",
  },
  {
    title: "Tam məxfilik",
    desc: "Müştərilərlə bağlı bütün məlumatlar tam məxfi saxlanılır və etik prinsiplərə riayət edilir.",
  },
  {
    title: "Operativ cavab",
    desc: "Sorğular və müraciətlər qısa müddətdə cavablandırılır, hüquqi proseslər gecikdirilmir.",
  },
  {
    title: "Qanuni və etik fəaliyyət",
    desc: "Bütün hüquqi xidmətlər Azərbaycan qanunvericiliyinə və peşə etikası qaydalarına uyğun aparılır.",
  },
];

export default function Features() {
  return (
    <section className="py-24 px-6 bg-gray-100 text-gray-800">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold">
          Niyə məni seçməlisiniz?
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {features.map((item, i) => (
          <div
            key={i}
            className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
