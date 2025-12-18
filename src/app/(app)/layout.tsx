import Header from "@/components/header";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "skelware",
  description: "Team area",
};

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
        <Header/>
        <main>
            {children}
        </main>
    </>
  );
}
