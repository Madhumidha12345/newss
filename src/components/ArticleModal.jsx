import { useEffect } from 'react';

export default function ArticleModal({ article, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!article) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <article className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="செய்தியை மூடு">
          &times;
        </button>
        <span className="modal-category" data-cat={article.category}>{article.category}</span>
        <h1 className="modal-title">{article.title}</h1>
        <div className="modal-meta">
          <span>{article.author} எழுதியது</span>
          <span className="meta-dot">&bull;</span>
          <span>{article.date}</span>
          <span className="meta-dot">&bull;</span>
          <span>{article.readTime}</span>
        </div>
        <img className="modal-image" src={article.image} alt={article.title} />
        <p className="modal-excerpt">{article.excerpt}</p>
        <p className="modal-body">{article.body}</p>
      </article>
    </div>
  );
}
