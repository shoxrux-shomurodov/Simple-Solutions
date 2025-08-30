import Image from "next/image";
import Link from "next/link";
// siz joylashtirgan rasm

// import Image from "next/image";
// import Link from "next/link";
import {
  Wallet,
  Clock,
  Handshake,
  Settings,
  Users,
  Monitor,
} from "lucide-react"; 
const projects = [
  {
    img: "/Image/item1.png",
    title: "Argentumsteel.uz",
    desc: "Декоративные металлоконструкции в Узбекистане",
    icon: "🔧",
  },
  {
    img: "/Image/item2.png",
    title: "Afmed.uz",
    desc: "Медицинское оборудование и препараты",
    icon: "➕",
  },
  {
    img: "/Image/item3.png",
    title: "GMGholding.uz",
    desc: "Оборудование для сельскохозяйственного сектора",
    icon: "🚜",
  },
  {
    img: "/Image/frame-3.png",
    title: "Alumarket.uz",
    desc: "Производство и поставка ламинированных полов",
    icon: "📐",
  },
  {
    img: "/Image/frame-4.png",
    title: "Unionestate.uz",
    desc: "Агентство жилой и промышленной недвижимости",
    icon: "🏢",
  },
  {
    img: "/Image/frame-7.png",
    title: "Rauto.uz",
    desc: "Выгодный автокредит в Узбекистане",
    icon: "🚗",
  },
  {
    img: "/Image/frame-5.png",
    title: "Mypro.uz",
    desc: "Компьютеры, моноблоки и периферийные устройства",
    icon: "💻",
  },
  {
    img: "/Image/frame-8.png",
    title: "Alumax.uz",
    desc: "Производство алюминиевых композитных панелей",
    icon: "🏗️",
  },
];// ikonlar


export default function WebDevSection() {
  return (
    <div className="w-full   flex flex-col gap-[60px] items-center">
      
        <section className=" w-full relative  flex items-center justify-center   isolate overflow-hidden bg-[#f6f7f9]">
      {/* fon uchun pastdagi to‘lqin */}  <svg
        className="absolute bottom-0 left-0 w-full "
        viewBox="0 0 1440 150"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#ffffff"
          fillOpacity="1"
          d="M0,96L60,80C120,64,240,32,360,32C480,32,600,64,720,80C840,96,960,96,1080,85.3C1200,75,1320,53,1380,42.7L1440,32L1440,150L1380,150C1320,150,1200,150,1080,150C960,150,840,150,720,150C600,150,480,150,360,150C240,150,120,150,60,150L0,150Z"
        ></path>
      </svg> 
      <div className="w-[90%]  relative">
      

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-24 md:grid-cols-2 md:py-32">
        {/* chap tomonda matn */}
        <div className="space-y-6">
          <h2 className="text-5xl font-extrabold leading-tight text-black md:text-6xl">
            Разработка <br /> <span className="text-[#9142FD]">веб-сайта</span>
          </h2>
          <p className="text-lg text-neutral-600">
            Готовы увеличить свои продажи? <br /> Оставьте заявку!
          </p>
           <Link
            href="/contact"
            className="mt-12 inline-block px-14 py-4 rounded-full bg-purple-700 text-white font-medium hover:bg-purple-500 transition"
          >
            оставить заявку
          </Link>
        </div>

        {/* o‘ngda rasm */}
        <div className="relative flex justify-center">
         <Image   src="/Image/sawe.png"
                     alt="Hero image"
                     width={500}
                     height={350}
                     className="rounded-lg"
                   />
        </div>
      </div>
      </div>
    </section>
     <section className="w-full bg-white py-16 px-6 flex justify-center">
      <div className="max-w-4xl text-center space-y-8">
        {/* Sarlavha */}
        <h2 className="text-4xl md:text-5xl font-bold text-black">
          Создание сайтов в Ташкенте
        </h2>

        {/* Tavsif */}
        <p className="text-neutral-600 text-lg leading-relaxed">
          Ключевой инструмент современного бизнеса – качественный сайт,
          проработанный до мельчайших деталей. Именно благодаря продающему сайту
          можно расширить клиентскую базу, привлечь новых партнеров и увеличить
          продажи.
        </p>

        {/* Srok & Stoimost */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 font-semibold text-2xl">
          <div>
            <p className="text-black">Сроки:</p>
            <p className="text-neutral-700">
              от <span className="text-purple-600 font-bold">7</span> дней
            </p>
          </div>
          <div>
            <p className="text-black">Стоимость:</p>
            <p className="text-neutral-700">
              от{" "}
              <span className="text-purple-600 font-bold">
                2.000.000
              </span>{" "}
              сум
            </p>
          </div>
        </div>

        {/* Tugma */}
        <Link
          href="/contact"
          className="inline-block mt-6 px-10 py-4 rounded-full bg-purple-600 text-white font-medium hover:bg-purple-500 transition"
        >
          ЗАКАЗАТЬ ВЕБ-САЙТ
        </Link>
      </div>
    </section>
    <section className="w-full bg-[#f6f7f9] py-20 px-6 flex justify-center">
        <div className=" w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-14">
            <span className="text-[#9142FD]">Почему</span> стоит выбрать именно
            нас?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Wallet className="w-10 h-10 text-[#9142FD]" />,
                title: "ФИКСИРОВАННАЯ ЦЕНА",
                text: "В итоговую цену на разработку сайта входят все необходимые работы по его созданию. Гарантируем отсутствие переплат.",
              },
              {
                icon: <Clock className="w-10 h-10 text-[#9142FD]" />,
                title: "СОБЛЮДАЕМ СРОКИ",
                text: "Знаем, насколько важен каждый день, поэтому разработка сайта под ключ происходит оперативно.",
              },
              {
                icon: <Handshake className="w-10 h-10 text-[#9142FD]" />,
                title: "ПОДДЕРЖКА НА СТАРТЕ",
                text: "В течение первого месяца жизни проекта оказываем техническую поддержку.",
              },
              {
                icon: <Settings className="w-10 h-10 text-[#9142FD]" />,
                title: "ПОПУЛЯРНЫЕ CMS",
                text: "Внедрим систему управления контента, управлять сайтом можно даже со смартфона.",
              },
              {
                icon: <Users className="w-10 h-10 text-[#9142FD]" />,
                title: "СОТРУДНИКИ С БОЛЬШИМ ОПЫТОМ",
                text: "Вы сотрудничаете с профессионалами, что гарантирует качество и отсутствие ошибок.",
              },
              {
                icon: <Monitor className="w-10 h-10 text-[#9142FD]" />,
                title: "ОБУЧЕНИЕ РАБОТЕ С САЙТОМ",
                text: "Готовый веб-ресурс переносится на рабочий домен и сразу готов к работе.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-8 bg-white rounded-2xl border border-purple-200 hover:shadow-lg transition"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-[#9142FD] mb-3">
                  {item.title}
                </h3>
                <p className="text-neutral-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
         <section className="w-full bg-white py-20  flex justify-center">
      <div className="   w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-14">
          Готовые <span className="text-[#9142FD]">проекты</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 ">
          {projects.map((p, idx) => (
            <div
              key={idx}
              className="relative group overflow-hidden rounded-lg shadow-md"
            >
              <Image
                src={p.img}
                alt={p.title}
                width={500}
                height={300}
                className="object-cover w-full h-56 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-center p-4">
                <span className="text-3xl">{p.icon}</span>
                <h3 className="text-lg font-bold text-white mt-2">{p.title}</h3>
                <p className="text-sm text-gray-200">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            href="/contact"
            className="px-10 py-4 rounded-full bg-purple-600 text-white font-medium hover:bg-purple-500 transition"
          >
            ВСЕ ПРОЕКТЫ
          </Link>
        </div>
      </div>
    </section>
    <section className="w-full bg-gradient-to-r from-purple-500 to-purple-700 py-20 text-center relative overflow-hidden">
  {/* Dekorativ doira */}
  <div className="absolute top-0 left-10 w-28 h-28 rounded-full bg-gradient-to-tr from-pink-300 to-purple-400 -translate-y-1/2"></div>

  <div className="max-w-3xl mx-auto relative z-10 px-4">
    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
      Оставьте заявку и получите расчет своего проекта
    </h2>

    <p className="text-lg text-white mb-6">
      или позвоните по номеру{" "}
      <a
        href="tel:+998505717158"
        className="font-semibold underline hover:text-pink-300 transition"
      >
        +998 (50) 571 71 58
      </a>
    </p>

    <Link
      href="/contact"
      className="px-12 py-4 rounded-full border-2 border-white text-white font-semibold hover:bg-white hover:text-purple-700 transition"
    >
      РАССЧИТАТЬ
    </Link>
  </div>
</section>

    </div>
    
  );
}
