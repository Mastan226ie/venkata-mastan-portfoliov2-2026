import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let animId;

    const move = (e) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener('mousemove', move);

    const loop = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      dot.style.transform  = `translate3d(${mx}px, ${my}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      animId = requestAnimationFrame(loop);
    };
    loop();

    const addHover = () => {
      ring.classList.add('hover');
      dot.classList.add('hover');
    };
    const removeHover = () => {
      ring.classList.remove('hover');
      dot.classList.remove('hover');
    };

    const observe = () => {
      document.querySelectorAll('a, button, [data-cursor], input, textarea, label, [role="button"]').forEach(el => {
        el.addEventListener('mouseenter', addHover);
        el.addEventListener('mouseleave', removeHover);
      });
    };
    observe();

    // Re-observe when DOM updates (e.g. framer-motion mounts)
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(animId);
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <div className="c-dot"  ref={dotRef}  aria-hidden="true" />
      <div className="c-ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}
