"use client";


import { Phone, Mail, MapPin, Facebook, Instagram, Send } from "lucide-react";

export default function ContactsPage() {
  const handleSubmit = (e) => {
    e.preventDefault(); // sahifa qayta yuklanmasligi uchun
    alert("✅ Qabul qilindi!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl grid md:grid-cols-2 w-full max-w-5xl p-8 gap-8">
        {/* Chap blok */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Контакты</h2>

          <div className="flex items-center gap-4 mb-4">
            <span className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
              <Phone />
            </span>
            <span>(50) 571-71-58</span>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <span className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
              <Mail />
            </span>
            <span>shoxruxshomurodov571@gmail.com</span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
              <MapPin />
            </span>
            <span> Manzil:
              40.020650, 66.257089
            </span>
          </div>

          <p className="text-gray-700 mb-6">
            Звоните! Цифровые технологии в умелых руках – гарантия вашей высокой прибыли!
          </p>

          <div className="flex gap-4">
            <a className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200" href="#">
              <Facebook size={20} />
            </a>
            <a className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200" href="https://www.instagram.com/shakh.ake_01/?__pwa=1#">
              <Instagram size={20} />
            </a>
            <a  className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200" href="https://t.me/shakh107">
              <Send size={20} />
            </a>
          </div>
        </div>

        {/* O‘ng blok – Forma */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Контактные данные</h2>
          <p className="text-gray-600 mb-6">
            Оставьте контактные данные и мы обязательно свяжемся с вами
          </p>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Имя"
              name="name"
            />
            <input
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Телефон *"
              type="tel"
              required
              name="phone"
            />
            <input
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="E-mail"
              type="email"
              name="email"
            />
            <textarea
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Комментарий"
              name="message"
            />
            <button
              type="submit"
              className="bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition"
            >
              Отправить
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}