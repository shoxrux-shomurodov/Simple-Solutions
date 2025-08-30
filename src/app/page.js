import Link from "next/link";
import Image from "next/image";
import React from "react";

export default function HomePage() {
  return (
    <div className="w-[100%] mx-auto    border flex flex-col gap-[60px] justify-center items-center">
      {/* Hero section */}
     <div className="w-full relative  flex items-center justify-center   isolate overflow-hidden bg-[#f6f7f9]">
       <svg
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
        <div className="w-[88%] min-h-[480px] flex  flex-col border-red-700 gap-[60px] items-center justify-between">
        <div>
          <h1 className="mt-8 max-w-[550px] text-[60px] font-bold text-black leading-tight">
            IT <span className="text-[#9142fd]">решения</span> для вашего бизнеса
          </h1>
          <p className="text-3xl font-semibold mt-6">Создание сайтов</p>
          <Link
            href="/contact"
            className="mt-12 inline-block px-14 py-4 rounded-full bg-purple-700 text-white font-medium hover:bg-purple-500 transition"
          >
            оставить заявку
          </Link>
        </div>
      </div>

        <div className="w-1/2 rgb(76, 76, 76) ">
          <Image
            src="/Image/mainimg.png"
            alt="Hero image"
            width={400}
            height={300}
            className="rounded-lg"
          />
        </div>
      </div>
     

      {/* Features section */}
      <div className="mt-[109px] mb-0 w-[87%] min-h-[480px] flex justify-between items-start">
        {/* Card 1 */}
        <div className="w-[300px] h-[250px] bg-white rounded-3xl shadow-md border border-gray-200 p-8 flex flex-col items-center text-center relative hover:shadow-xl transition">
          <div className="absolute -top-12 bg-white rounded-full p-6 shadow-md">
            <Image
              src="/Image/ico1.png"
              alt="Иконка"
              width={80}
              height={80}
              className="w-[80px] h-[80px] object-contain"
            />
          </div>
          <h2 className="mt-12 text-xl font-bold">Работаем на результат</h2>
          <p className="mt-4 text-gray-600 max-w-[250px]">
            Всегда доводим наши проекты до победного финала, оказывая поддержку нашим клиентам
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-3xl shadow-md border border-gray-200 p-8 flex flex-col items-center text-center relative hover:shadow-xl transition">
          <div className="absolute -top-12 bg-white rounded-full p-6 shadow-md">
            <Image
              src="/Image/ico.jpg"
              alt="Иконка"
              width={80}
              height={80}
              className="w-[80px] h-[80px] object-contain"
            />
          </div>
          <h2 className="mt-12 text-xl font-bold">Постоянно развиваемся</h2>
          <p className="mt-4 text-gray-600 max-w-[250px]">
            Мы – молодой и энергичный коллектив, но с большим опытом работы
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-3xl shadow-md border  border-gray-200 p-8 flex flex-col items-center text-center relative hover:shadow-xl transition">
          <div className="absolute -top-12 bg-white rounded-full p-6 shadow-md">
            <Image
              src="/Image/ico2.png"
              alt="Иконка"
              width={80}
              height={80}
              className="w-[80px] h-[80px] object-contain"
            />
          </div>
          <h2 className="mt-12 text-xl font-bold">Оказываем поддержку</h2>
          <p className="mt-4 text-gray-600 max-w-[250px]">
            Бесплатно оказываем техническую поддержку в течение месяца после сдачи проекта
          </p>
        </div>
      </div>

      {/* Services section */}
      <div className="w-full flex flex-col bg-white text-center">
        <h1 className="text-3xl font-bold text-whiteinline-block px-6 py-2 rounded-md">
          Услуги
        </h1>

        <div className="mt-12 flex items-center  justify-between gap-12">
          {/* Left image */}
          <div className="flex-1">
            <Image
              src="/Image/uslimg1.png"
              alt="Service illustration"
              width={500}
              height={400}
              className="w-full h-auto bg-slate-200 object-contain"
            />
          </div>

          {/* Right content */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-purple-100 text-purple-600 font-bold rounded-full w-8 h-8 flex items-center justify-center">
                1
              </span>
              <h2 className="text-2xl font-bold">Разработка сайта</h2>
            </div>

            <p className="text-gray-600 text-left  mb-6">
              Ключевой инструмент современного бизнеса – качественный сайт,<br /> проработанный до
              мельчайших деталей. Именно благодаря <br /> продающему сайту можно расширить клиентскую базу,
              привлечь новых <br /> партнеров и увеличить продажи.
            </p>

            <div className="flex gap-[69px] mb-8">
              <div>
                <p className="text-xl font-bold">Сроки:</p>
                <p>
                  от <span className="text-purple-600 font-semibold">20</span> дней
                </p>
              </div>
              <div>
                <p className="text-xl font-bold">Стоимость:</p>
                <p>
                  от <span className="text-purple-600 font-semibold">5.000.000</span> сум
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Link
                href="/contact"
                className="px-8 py-3 rounded-full bg-purple-700 text-white font-medium hover:bg-purple-500 transition"
              >
                ЗАКАЗАТЬ САЙТ
              </Link>
              <Link
                href="/sites"
                className="px-8 py-3 rounded-full border border-purple-600 text-purple-600 font-medium hover:bg-purple-600 hover:text-white transition"
              >
                ПОДРОБНЕЕ
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CRM section */}
      <section className="max-w-7xl  bg-white mx-auto grid md:grid-cols-2 gap-10 items-center px-6 py-16">
        {/* Left */}
        <div className="space-y-6">
          <span className="inline-block bg-purple-100 text-purple-600 px-4 py-2 rounded-full font-medium">
            2
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-black">
            Внедрение CRM-системы
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Один из профилей нашей компании – разработка и внедрение CRM-систем.
            Данные системы представляют собой особый вид программного обеспечения,
            с помощью которого удается автоматизировать процессы взаимодействия
            компании и клиентов.
          </p>

          <div className=" flex gap-4 font-bold text-xl">
            <div>
              <p>Сроки:</p>
              <p className="text-purple-600">от 5 дней</p>
            </div>
            <div>
              <p>Стоимость:</p>
              <p className="text-purple-600">от 2.000.000 сум</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/contact"
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-full shadow-md transition"
            >
              ВНЕДРИТЬ CRM
            </Link>

            <Link
              href="/automation"
              className="px-6 py-3 bg-white hover:bg-purple-700 hover:text-white text-black font-medium rounded-full shadow-md transition"
            >
               ПОДРОБНЕЕ
            </Link>
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center">
          <Image
            src="/Image/uslimg2.png"
            alt="Service illustration"
            width={500}
            height={400}
            className="w-full h-auto bg-slate-200 object-contain"
          />
        </div>
      </section>

      {/* --- Новый блок: "Как мы работаем" --- */}
      <section className="w-full bg-white py-16">
        <h2 className="text-4xl font-bold text-center mb-12">Как мы работаем</h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Step 1 */}
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 flex items-center justify-center bg-purple-200 text-purple-700 font-bold rounded-lg text-xl">
              1
            </span>
            <div>
              <h3 className="text-xl font-bold">Заявка или звонок</h3>
              <p className="text-gray-600">Связываемся с вами любым удобным для вас образом</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 flex items-center justify-center bg-purple-200 text-purple-700 font-bold rounded-lg text-xl">
              2
            </span>
            <div>
              <h3 className="text-xl font-bold">Брифинг и Т.З</h3>
              <p className="text-gray-600">После успешного составления технического задания устанавливаем стоимость и сроки проекта</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 flex items-center justify-center bg-purple-200 text-purple-700 font-bold rounded-lg text-xl">
              3
            </span>
            <div>
              <h3 className="text-xl font-bold">Заключение договора</h3>
              <p className="text-gray-600">После заключения договора приступаем к работе над проектом</p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 flex items-center justify-center bg-purple-200 text-purple-700 font-bold rounded-lg text-xl">
              4
            </span>
            <div>
              <h3 className="text-xl font-bold">Комментарии и правки</h3>
              <p className="text-gray-600">На промежуточном этапе предоставляем демо-версию, учитываем комментарии и правки заказчика</p>
            </div>
          </div>

          {/* Step 5 */}
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 flex items-center justify-center bg-purple-200 text-purple-700 font-bold rounded-lg text-xl">
              5
            </span>
            <div>
              <h3 className="text-xl font-bold">Сдача проекта</h3>
              <p className="text-gray-600">Сдаем проект, соблюдая все договоренности и сроки</p>
            </div>
          </div>

          {/* Step 6 */}
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 flex items-center justify-center bg-purple-200 text-purple-700 font-bold rounded-lg text-xl">
              6
            </span>
            <div>
              <h3 className="text-xl font-bold">Поддержка</h3>
              <p className="text-gray-600">В течение первого месяца сдачи проекта оказываем техническую поддержку</p>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-white py-20">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    
    {/* Left side - text */}
    <div>
      <h2 className="text-5xl font-bold mb-6">Кто мы?</h2>
      <p className="text-gray-700 mb-4">
        Наше digital агентство специализируется на разработке сайтов, интернет-магазинов,
        CRM систем. За долгие годы работы наша творческая команда завершила множество
        проектов. Большинство из них были успешными, менее успешные подарили нам
        бесценный опыт и позволили провести работу над ошибками.
      </p>
      <p className="text-gray-700 mb-4">
        Сегодня многие предприниматели четко понимают, что будущее за информационными
        технологиями, что нужно вести бизнес в цифровом мире, но не многие знают с чего
        начать и как грамотно выстроить эту структуру. Такие предприниматели становятся
        легкой добычей для неопытных и недобросовестных компаний. Чтобы не попасть в
        руки дилетантов, обращайтесь в наше агентство с надежной репутацией.
      </p>
      <p className="text-gray-700 mb-4">
        Мы готовы предложить своим клиентам комплексный подход в решении сложных задач,
        ответим на все интересующие вопросы, поделимся своим бесценным опытом,
        добавим креатива.
      </p>

      <div className="mt-6">
        <p className="font-bold">шохрух шомуродов</p>
       
      </div>
    </div>

    {/* Right side - image with purple background */}
    <div className="relative flex justify-center md:justify-end">
      {/* Purple circle background */}
      <div className="absolute w-80 h-80 bg-purple-500 rounded-full -z-10 top-10 right-10"></div>
      <div className="absolute w-16 h-16 bg-purple-500 rounded-full -z-10 bottom-0 left-16"></div>

      {/* Image */}
      <img 
        src="/Image/uzim.png"
        alt="Основатель компании"
        className="relative z-10  rounded-full max-h-[450px] object-contain"
      />
    </div>
  </div>
</section>
 {/* CTA Section */}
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
