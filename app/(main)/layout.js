import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <div className="min-h-[70vh]">{children}</div>
      <Footer />
      <ChatWidget />
    </>
  );
}