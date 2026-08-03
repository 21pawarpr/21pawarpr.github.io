import { useState, type ComponentType } from "react";
import Sidebar from "./components/Sidebar";
import Navbar, { type Page } from "./components/Navbar";
import About from "./components/About";
import Resume from "./components/Resume";
import Portfolio from "./components/Portfolio";
import Blog from "./components/Blog";
import Contact from "./components/Contact";

const PAGES: Record<Page, ComponentType> = {
  about: About,
  resume: Resume,
  portfolio: Portfolio,
  blog: Blog,
  contact: Contact,
};

function App() {
  const [activePage, setActivePage] = useState<Page>("about");

  const handleNavigate = (page: Page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };

  const ActivePageComponent = PAGES[activePage];

  return (
    <main>
      <Sidebar />

      <div className="main-content">
        <Navbar activePage={activePage} onNavigate={handleNavigate} />
        <ActivePageComponent />
      </div>
    </main>
  );
}

export default App;
