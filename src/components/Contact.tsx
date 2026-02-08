export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* SOL — MƏTN */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Əlaqə</h2>

          <p className="text-gray-300 mb-6">
            Hüquqi dəstək almaq və məsləhət üçün əlaqə saxlaya bilərsiniz.
            Müraciətləriniz operativ şəkildə cavablandırılır.
          </p>

          <div className="space-y-3 text-gray-300">
            <p>📍 Bakı, Azərbaycan</p>
            <p>📞 055 555 69 63</p>
            <p>💬 WhatsApp mövcuddur</p>
          </div>

          <div className="mt-8 flex gap-4 flex-wrap">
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

        {/* SAĞ — GOOGLE MAP */}
        <div className="rounded-xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8348.314531024773!2d49.79880608683038!3d40.4074632323474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d730006ae05%3A0xa3469bd2110e386!2sPresidium%20of%20Azerbaijani%20Bar%20Association!5e0!3m2!1sen!2saz!4v1770567458447!5m2!1sen!2saz
"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </div>
    </section>
  );
}
