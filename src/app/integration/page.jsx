import Image from "next/image";
import Link from "next/link";


const cards = [
  {
    title: "CRM",
    desc: "Управляйте взаимоотношениями с клиентами, отслеживайте лиды и автоматизируйте последующие действия для увеличения продаж.",
    img: "/Image/sm1.jpg",
  },
  {
    title: "Бухгалтерия",
    desc: "Получите контроль над своими финансами в режиме реального времени с помощью автоматизированных операций и инструментов отчетности.",
    img: "/Image/sm2.jpg",
  },
  {
    title: "Продажи",
    desc: "Упростите процесс продаж и более эффективно управляйте воронкой продаж.",
    img: "/Image/sm3.jpg",
  },
  {
    title: "Закупки",
    desc: "Получайте аналитику и отчёты для принятия взвешенных управленческих решений.",
    img: "/Image/sm4.jpg",
  },
  {
    title: "Склад",
    desc: "Оптимизируйте процессы закупок с помощью отслеживания затрат для лучшего контроля запасов.",
    img: "/Image/sm5.jpg",
  },
  {
    title: "Производство",
    desc: "Повысьте эффективность цепочки поставок с помощью отслеживания запасов в режиме реального времени и сканирования штрихкодов.",
    img: "/Image/sm6.jpg",
  },
  {
    title: "HR",
    desc: "Автоматизируйте производственные процессы с помощью планирования в реальном времени для повышения эффективности производства..",
    img: "/Image/sm7.jpg",
  },
  {
    title: "Документооборот",
    desc: "Централизуйте управление документами с помощью безопасного хранилища и контроля версий для бесперебойной совместной работы.",
    img: "/Image/sm8.jpg",
  },
  {
    title: "Панели управления",
    desc: "Создавайте настраиваемые панели мониторинга в режиме реального времени для мониторинга ключевых показателей эффективности во всех сферах бизнеса.",
    img: "/Image/sm9.jpg",
  },
];

export default function SolutionsSection() {
  return (
    <div className="w-full">
       <section className="relative w-full h-[700px] flex items-center">
      {/* Fon rasmi */}
      <Image
        src="/Image/noutbuk.jpg" // rasmingni public papkaga qo‘y: public/hero-bg.png
        alt="Background"
        fill
        className="object-cover"
        priority
      />

      {/* Overlay qismi */}
      <div className=" relative max-w-lg bg-white rounded-2xl shadow-lg p-8 ml-[80px]">
        <Image
          src="/Image/odoo.png" // agar logo ham alohida bo‘lsa
          alt="Odoo logo"
          width={80}
          height={30}
          className="mb-4"
        />
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Весь ваш бизнес на одной платформе
        </h1>
        <p className="text-gray-600 mb-6">
          Раскройте весь потенциал вашего бизнеса с помощью Odoo, комплексного ERP-решения,
          которое интегрирует все аспекты вашей деятельности.
        </p>
        <Link
            href="/contact"
            className=" inline-block px-16 py-6 rounded-full bg-purple-700 text-white font-medium hover:bg-purple-500 transition"
          >
           ОСТАВИТЬ ЗАЯВКУ
          </Link>
      </div>
    </section>
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-10 text-center">
        Что такое Odoo?
      </h1>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
        {cards.map((card, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <div className="relative w-full h-52">
              <Image
                src={card.img}
                alt={card.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {card.title}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
     <section className="relative w-full bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6 md:px-12">
        
        {/* Chap taraf - Matn */}
        <div className="space-y-6 text-gray-800 leading-relaxed">
          <p>
            В Simple Solutions мы гордимся тем, что являемся официальным партнёром
            Odoo, статусом, который отражает наш обширный опыт и стремление к
            совершенству. Имея многолетний опыт, мы успешно поставляем
            индивидуальные ERP-решения для широкого спектра отраслей, помогая
            компаниям всех размеров достигать своих операционных целей.
          </p>
          <p>
            Мы специализируемся на создании индивидуальных решений Odoo,
            которые не только оптимизируют повседневные операции, но и
            оптимизируют распределение ресурсов, сокращают эксплуатационные
            расходы и повышают общую производительность бизнеса.
          </p>
          <p>
            От первоначальной консультации до окончательного развертывания мы
            обеспечиваем плавную трансформацию, которая позволяет вашей компании
            работать более эффективно и оставаться конкурентоспособной на быстро
            меняющемся рынке.
          </p>
        </div>

        {/* O‘ng taraf - Rasm */}
        <div className="flex items-center justify-center">
          <div className="relative w-[600px] h-[400px]">
            <Image
              src="/Image/experience.jpg" // o‘sha qo‘l rasmi joylashgan fayl
              alt="Odoo Solutions"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>
        </div>

      </div>
    </section>

      <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Почему стоит выбрать Simple Solutions для Odoo?
        </h2>

       
        <div className="flex items-center justify-center gap-8 mb-8">
          <Image
            src="/Image/logo-90x29.png"
            alt="Simple Solutions"
            width={120}
            height={50}
          />
          <Image
            src="/Image/odoo.png"
            alt="Odoo"
            width={120}
            height={50}
          />
        </div>

        
        <p className="text-gray-600 mb-4 leading-relaxed">
          Выбор Simple Solutions в качестве партнера Odoo означает, что вы работаете с командой,
          которая понимает цели вашего бизнеса и знает, как согласовать возможности Odoo с вашими потребностями.
        </p>
        <p className="text-gray-600 mb-4 leading-relaxed">
          Наш опыт внедрения Odoo в различных отраслях позволил нам отточить наш подход, предоставляя решения,
          которые генерируют измеримые результаты.
        </p>
        <p className="text-gray-600 mb-4 leading-relaxed">
          От первоначальной консультации до поддержки после внедрения, мы стремимся к вашему успеху на каждом этапе.
          Позвольте нам помочь вам раскрыть новые возможности эффективности и стимулировать рост
          с помощью индивидуального решения Odoo.
        </p>

       
        <div className="mt-14">
          <div className= "w-full bg-purple-600 text-white rounded-[3rem] px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-lg font-semibold max-w-2xl leading-relaxed text-center md:text-left">
              Только представьте, как изменится ваш бизнес, когда у каждого сотрудника появится
              грамотно подобранный инструмент с идеальной интеграцией.
            </p>
            <Link
            href="/contact"
            className="mt-12 inline-block px-14 py-4 rounded-full bg-white text-black font-medium hover:bg-purple-700 hover:border hover:text-white transition"
          >
            оставить заявку
          </Link>
          </div>
        </div>
      </div>
    </section>


    </div>
  );
}
