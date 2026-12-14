import { useEffect, useRef, useState } from 'react';

const listeners = new WeakMap();
let observer;

function observePhoto(image, load) {
  observer ??= new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      listeners.get(target)?.();
      observer.unobserve(target);
      listeners.delete(target);
    }
  }, { rootMargin: '240px' });

  listeners.set(image, load);
  observer.observe(image);
  return () => {
    observer.unobserve(image);
    listeners.delete(image);
  };
}

export default function CatalogPhoto({ src, onError }) {
  const image = useRef(null);
  const [nearViewport, setNearViewport] = useState(() => typeof IntersectionObserver !== 'function');

  useEffect(() => {
    if (!nearViewport && image.current) return observePhoto(image.current, () => setNearViewport(true));
  }, [nearViewport]);

  return <img ref={image} src={nearViewport ? src : undefined} alt="" loading="lazy" decoding="async" onError={onError} />;
}
