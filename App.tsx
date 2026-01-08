import React, { useState, useEffect } from 'react';
import { Page, DrawingTool } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Academics from './components/Academics';
import Admissions from './components/Admissions';
import Events from './components/Events';
import Contact from './components/Contact';
import LearningTools from './components/LearningTools';
import CustomCursor from './components/CustomCursor';
import DrawingLayer from './components/DrawingLayer';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [activeTool, setActiveTool] = useState<DrawingTool>(DrawingTool.Pencil);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as Page;
      if (Object.values(Page).includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage(Page.Home);
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: Page) => {
    window.location.hash = page;
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home: return <Home onNavigate={navigateTo} />;
      case Page.About: return <About />;
      case Page.Academics: return <Academics />;
      case Page.Admissions: return <Admissions />;
      case Page.Events: return <Events />;
      case Page.Contact: return <Contact />;
      case Page.LearningTools: return <LearningTools />;
      default: return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-softBg selection:bg-accent selection:text-primary relative overflow-x-hidden">
      <CustomCursor tool={activeTool} isDrawing={isDrawing} />
      <DrawingLayer 
        tool={activeTool} 
        setTool={setActiveTool} 
        onDrawingStateChange={setIsDrawing}
      />
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />
      
      {/* Removed pt-[64px] md:pt-[80px] to allow hero/headers to touch the top/navbar */}
      <main className="flex-grow relative z-10">
        {renderPage()}
      </main>
      
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;