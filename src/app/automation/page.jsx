import Image from 'next/image';
import Link from "next/link";

export default function AutomationPage() {
  return (
    <div className="w-full border  flex flex-col items-center justify-center">
      <section className="relative w-full min-h-[500px] flex items-center bg-black">
      {/* O‘ng tomonda fon rasmi */}
      <div className="absolute right-0 top-0 w-1/2 h-full">
        <Image
          src="/Image/noutbook.jpg"  // public papkaga joylashtirilgan rasmi
          alt="Office Desk   Background"
          fill
          className="object-cover opacity-70"
        />
      </div>

      {/* Qora gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>

      {/* Kontent */}
      <div className="relative z-10 max-w-9xl mx-36 px-6 md:px-12 text-white w-full md:w-1/2 w-80">
        <h1 className="w-[900px] text-[45px]  font-bold">
          Внедрение CRM-системы Битрикс24<br />
          <span className="py-2 w-[900px] text-[45px]  font-bold"> От золотого партнера в Узбекистане</span>
        </h1>
         <Link
          href="/contact"
          className="inline-block mt-6 px-10 py-4 rounded-full bg-purple-600 text-white text-2xl font-medium hover:bg-purple-500 transition"
        >
          оставить заявку
        </Link>
      </div>
    </section>
     <section className="relative w-full min-h-[600px] grid md:grid-cols-2 gap-10 items-center px-6 md:px-12 bg-gray-50">
        {/* Chap taraf - Matn */}
        <div className="space-y-6 text-gray-900">
          <h2 className="text-4xl md:text-5xl font-bold leading-snug">
            Автоматизация бизнес-процессов
          </h2>
          <p className="text-lg text-gray-600">
            Мы помогаем компаниям автоматизировать продажи, маркетинг и
            обслуживание клиентов, чтобы увеличить эффективность бизнеса.
          </p>
          <ul className="space-y-3 text-gray-700">
            <li>✅ Контроль задач и сотрудников</li>
            <li>✅ Автоматические отчеты и аналитика</li>
            <li>✅ Удобная интеграция с другими сервисами</li>
          </ul>
          <Link
            href="/services"
            className="inline-block mt-6 px-10 py-4 rounded-full bg-purple-600 text-white text-xl font-medium hover:bg-purple-500 transition"
          >
            Узнать больше
          </Link>
        </div>

        {/* O‘ng taraf - Rasm */}
        <div className="flex items-center justify-center">
          <div className="relative w-[1300px] h-[800px]">
            <Image
              src="/Image/cardchat3.png" // 2-rasmni public/Image papkaga qo‘yasan
              alt="Office teamwork"
              fill
              className="object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </section>
             <section className="w-full bg-white px-6 md:px-16 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Какие проблемы решает CRM-система Битрикс24
        </h2>

        {/* Иконкалар qatori */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-white text-3xl">
              🛠️
            </div>
            <p className="mt-4 text-gray-700 text-sm">
              Потеря заявок и <br /> пропущенные звонки
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-white text-3xl">
              ⏰
            </div>
            <p className="mt-4 text-gray-700 text-sm">
              Нехватка времени <br /> из-за рутинных задач
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-white text-3xl">
              📊
            </div>
            <p className="mt-4 text-gray-700 text-sm">
              Отсутствие показателей <br /> и отчетов
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-white text-3xl">
              👎
            </div>
            <p className="mt-4 text-gray-700 text-sm">
              Отрицательные отзывы <br /> и недовольные клиенты
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-white text-3xl">
              🔒
            </div>
            <p className="mt-4 text-gray-700 text-sm">
              Незащищенные <br /> данные
            </p>
          </div>
        </div>

        {/* Rasm + text blok */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <h3 className="text-2xl font-bold">
              Битрикс24.CRM – Помогает работать вместе и успевать вовремя
            </h3>
            <p className="text-gray-600">
              Вместо десятков сервисов и приложений — единая платформа для
              организации работы всей компании.
            </p>
            <Link
              href="/contact"
              className="inline-block mt-4 px-8 py-3 rounded-full bg-purple-600 text-white text-lg font-medium hover:bg-purple-500 transition"
            >
              оставить заявку
            </Link>
          </div>
          <div className="relative w-full h-[400px]">
            <Image
              src="/Image/whatisbitrix2.jpg"
              alt="Bitrix24 dashboard"
              fill
              className="object-contain drop-shadow-xl"
            />
          </div>
        </div>

        {/* CTA Pastki qism */}
        <div className="mt-20 bg-purple-600 text-white rounded-[40px] p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-lg md:text-2xl font-medium text-center md:text-left">
            Появились вопросы или нужно провести презентацию продукта? <br /> Тогда оставьте заявку
          </p>
          <Link
            href="/contact"
            className="px-8 py-3 rounded-full bg-white text-purple-600 text-lg font-bold hover:bg-gray-100 transition"
          >
            Оставить заявку
          </Link>
        </div>
      </section>
       <section className="w-full bg-white px-6 md:px-16 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Как происходит процесс внедрения
        </h2>
        <p className="text-gray-600 mb-12">
          Консультация, настройка, обучение, сопровождение
        </p>

        <div className="grid md:grid-cols-4 gap-10">
          {[
            {
              step: "1",
              title: "Встреча и обсуждение",
              text: "Выявляем потребности компании и определяем цели внедрения.",
            },
            {
              step: "2",
              title: "Настройка системы",
              text: "Устанавливаем CRM под задачи бизнеса, интегрируем сервисы.",
            },
            {
              step: "3",
              title: "Обучение сотрудников",
              text: "Проводим обучение по работе с системой.",
            },
            {
              step: "4",
              title: "Сопровождение и техподдержка",
              text: "Обеспечиваем поддержку и помощь в использовании CRM.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center p-6"
            >
              <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {item.step}
              </div>
              <h4 className="mt-4 text-xl font-bold">{item.title}</h4>
              <p className="mt-2 text-gray-600 text-sm">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-700 text-lg">
            Хотите рассчитать стоимость и сроки внедрения в вашу компанию? <br />
            Тогда переходите по ссылке заполнив форму
          </p>
          <Link
            href="/contact"
            className="px-10 py-4 rounded-full bg-purple-600 text-white text-lg font-bold hover:bg-purple-500 transition"
          >
            оставить заявку
          </Link>
        </div>
      </section>

      {/* 2-Section: Bitrix24. CRM помогает продавать больше */}
      
     
    </div>
  );
}
