import { useState, useRef, useEffect } from 'react';
import Breadcrumb from './Breadcrumb.jsx';
import Sidebar from './Sidebar.jsx';
import EmailPopup from './EmailPopup.jsx';
import PageFooter from '../layout/PageFooter.jsx';
import ArticleHeader from './article/ArticleHeader.jsx';
import TableOfContents from './article/TableOfContents.jsx';
import ArticleBody from './article/ArticleBody.jsx';

export default function ArticlePage() {
  const [popupOpen, setPopupOpen] = useState(false);
  const scrollTriggered = useRef(false);

  const openPopup = () => setPopupOpen(true);
  const closePopup = () => setPopupOpen(false);

  // Trigger popup at 60% scroll depth through article body
  useEffect(() => {
    const handleScroll = () => {
      if (scrollTriggered.current) return;
      const articleEl = document.querySelector('.article-body');
      if (!articleEl) return;
      const articleTop = articleEl.offsetTop;
      const articleHeight = articleEl.offsetHeight;
      const scrolled = window.scrollY + window.innerHeight - articleTop;
      const depth = scrolled / articleHeight;
      if (depth >= 0.6) {
        scrollTriggered.current = true;
        setPopupOpen(true);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Breadcrumb />

      <div className="page-wrapper">
        <main className="article-main">
          <ArticleHeader />
          <TableOfContents />
          <ArticleBody onOpenPopup={openPopup} />
        </main>

        <Sidebar onOpenPopup={openPopup} />
      </div>

      <PageFooter />

      <EmailPopup isOpen={popupOpen} onClose={closePopup} />
    </>
  );
}
