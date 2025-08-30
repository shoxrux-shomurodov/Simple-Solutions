import "./globals.css";
import Header from "./companents/Header";

export const metadata = {
  title: "Simple Solutions",
  description: "Created with Next.js",
};


export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className=" body flex flex-col   antialiased">
        <Header />
        <main className="min-w-[100%] flex items-center justify-center">{children}</main>
      </body>
    </html>
  );
}