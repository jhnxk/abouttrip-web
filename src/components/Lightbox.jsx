import { useEffect } from 'react';
import { asset } from './Photo.jsx';

// 사진 크게 보기 창. images = 사진 경로 배열, index = 지금 보는 사진 번호
// 바깥(어두운 부분) 클릭 · ✕ 버튼 · Esc 키로 닫고, ‹ › 버튼이나 ← → 키로 넘겨요.
export default function Lightbox({ images, index, onClose, onChange }) {
  const total = images.length;
  const go = (step) => onChange((index + step + total) % total);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && total > 1) go(1);
      if (e.key === 'ArrowLeft' && total > 1) go(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // 뒤 페이지 스크롤 막기
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  });

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="사진 크게 보기" onClick={onClose}>
      <img className="lightbox__img" src={asset(images[index])} alt={`사진 ${index + 1} / ${total}`} onClick={(e) => e.stopPropagation()} />
      <button type="button" className="lightbox__close" aria-label="닫기" onClick={onClose}>✕</button>
      {total > 1 && (
        <>
          <button type="button" className="lightbox__nav lightbox__nav--prev" aria-label="이전 사진" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
          <button type="button" className="lightbox__nav lightbox__nav--next" aria-label="다음 사진" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
          <span className="lightbox__count">{index + 1} / {total}</span>
        </>
      )}
    </div>
  );
}