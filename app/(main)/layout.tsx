import { Footer } from "@/src/components/layouts/Footer";
import { Header } from "@/src/components/layouts/Header";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="grow">{children}</main>
      <Footer />
    </>
  );
}
