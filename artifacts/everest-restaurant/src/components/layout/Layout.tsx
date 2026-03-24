import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden relative">
      <Navbar />
      <main className="flex-1 flex flex-col mt-[104px] relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
