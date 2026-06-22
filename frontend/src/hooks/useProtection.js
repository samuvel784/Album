import { useEffect, useState } from 'react';

export default function useProtection() {
  const [isVisible, setIsVisible] = useState(true);
  const [devToolsDetected, setDevToolsDetected] = useState(false);

  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    const handleKeyDown = (e) => {
      if (
        e.key === 'F12' ||
        e.key === 'F11' ||
        (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) ||
        (e.ctrlKey && e.key.toUpperCase() === 'U') ||
        (e.ctrlKey && e.key.toUpperCase() === 'S') ||
        (e.ctrlKey && e.key.toUpperCase() === 'P') ||
        (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'P') ||
        (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'J')
      ) {
        e.preventDefault();
      }
    };

    const handleDragStart = (e) => {
      if (e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO' || e.target.tagName === 'A' || e.target.tagName === 'CANVAS') {
        e.preventDefault();
      }
    };

    const handleCopy = (e) => {
      if (e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO' || e.target.tagName === 'CANVAS') {
        e.preventDefault();
      }
    };

    const handleVisibility = () => {
      setIsVisible(!document.hidden);
    };

    const detectDevTools = () => {
      const threshold = 160;
      const widthDiff = window.outerWidth - window.innerWidth;
      const heightDiff = window.outerHeight - window.innerHeight;
      const detected = widthDiff > threshold || heightDiff > threshold;
      setDevToolsDetected(detected);
    };

    const injectAntiPrint = () => {
      const style = document.createElement('style');
      style.id = 'anti-print';
      style.textContent = `
        @media print {
          html, body {
            display: none !important;
          }
          body::before {
            content: "This content is protected and cannot be printed.";
            display: block;
            padding: 2rem;
            font-family: system-ui, sans-serif;
            font-size: 1.2rem;
            color: #333;
          }
        }
      `;
      document.head.appendChild(style);
      return style;
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('copy', handleCopy);
    document.addEventListener('visibilitychange', handleVisibility);

    const devToolsInterval = setInterval(detectDevTools, 600);
    const printStyle = injectAntiPrint();

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('visibilitychange', handleVisibility);
      clearInterval(devToolsInterval);
      printStyle.remove();
    };
  }, []);

  return { isVisible, devToolsDetected };
}
