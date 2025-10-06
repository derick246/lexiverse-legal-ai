import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import ContextDrawer from "./ContextDrawer";
import { Menu, X } from "lucide-react";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Mobile Sidebar Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden fixed bottom-4 left-4 z-50 p-3 glass-panel rounded-full hover-glow"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Left Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-64 transition-transform duration-300 ease-in-out`}
        >
          <Sidebar />
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>

        {/* Right Context Drawer */}
        <aside
          className={`${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          } lg:translate-x-0 fixed lg:static inset-y-0 right-0 z-40 w-80 transition-transform duration-300 ease-in-out`}
        >
          <ContextDrawer onClose={() => setDrawerOpen(false)} />
        </aside>

        {/* Mobile Drawer Toggle */}
        <button
          onClick={() => setDrawerOpen(!drawerOpen)}
          className="lg:hidden fixed bottom-4 right-4 z-50 p-3 glass-panel rounded-full hover-glow"
        >
          {drawerOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </div>
  );
};

export default MainLayout;
