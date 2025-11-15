
import React, { useEffect, useRef, useState } from 'react';
import './Dino.css';

function Dino() {
  // worldX is how far the world has scrolled (px). We move the background by -worldX.
  const [worldX, setWorldX] = useState(0);
  const moveRef = useRef({ left: false, right: false });
  const rafRef = useRef(null);
  const lastRef = useRef(null);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'ArrowRight') moveRef.current.right = true;
      if (e.key === 'ArrowLeft') moveRef.current.left = true;
    }
    function onKeyUp(e) {
      if (e.key === 'ArrowRight') moveRef.current.right = false;
      if (e.key === 'ArrowLeft') moveRef.current.left = false;
    }

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const speed = 250; // pixels per second
    lastRef.current = performance.now();

    function loop(now) {
      const dt = (now - lastRef.current) / 1000;
      lastRef.current = now;
      let dx = 0;
      if (moveRef.current.right) dx += speed * dt;
      if (moveRef.current.left) dx -= speed * dt;
      if (dx !== 0) {
        setWorldX((w) => Math.max(0, w + dx));
      }
      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // background position moves opposite to worldX
  const gameStyle = { backgroundPosition: `${-worldX}px bottom` };

  return (
    <div className="Dino">
      <header className="Dino-header">
        <div id="mario"></div>
      </header>
    </div>
  );
}

export default Dino;
