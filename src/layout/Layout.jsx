import Navbar from "../components/Navbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[rgb(250,246,238)] text-[rgb(36,23,17)]">
      <Navbar />
      <main className="flex-1 mt-16">
        <div className="w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
