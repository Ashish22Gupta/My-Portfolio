import React, { useEffect } from 'react';
import './App.css';
import Card from './Component/Card';

const MAX_WAIT = 15000;

const App = () => {
  useEffect(() => {
    let cancelled = false;
    const loader = document.getElementById('page-loader');
    if (!loader) return undefined;
    const bar = loader.querySelector('.pl-stars');

    const windowLoaded = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', resolve, { once: true });
    });
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const images = Array.from(document.querySelectorAll('#root img')).map((img) =>
      new Promise((resolve) => {
        if (img.complete) resolve();
        else {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        }
      })
    );

    const tasks = [windowLoaded, fontsReady, ...images];
    let done = 0;
    tasks.forEach((task) =>
      task.then(() => {
        done += 1;
        if (bar) bar.style.backgroundSize = `${(done / tasks.length) * 100}% 100%`;
      })
    );

    const finish = () => {
      if (cancelled) return;
      loader.classList.add('pl-hide');
      setTimeout(() => loader.remove(), 400);
    };
    const fallback = setTimeout(finish, MAX_WAIT);
    Promise.all(tasks).then(() => {
      clearTimeout(fallback);
      finish();
    });
    const noop = () => {};
    document.addEventListener('touchstart', noop, { passive: true });

    return () => {
      cancelled = true;
      clearTimeout(fallback);
      document.removeEventListener('touchstart', noop);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Card />
    </div>
  );
};

export default App;
