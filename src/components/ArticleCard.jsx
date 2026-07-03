export default function ArticleCard({ article, onOpen, variant = 'standard' }) {
  if (variant === 'compact') {
    return (
      <article className="card card-compact" onClick={() => onOpen(article)}>
        <img className="card-image-compact" src={article.image} alt={article.title} />
        <div className="card-body-compact">
          <span className="card-category" data-cat={article.category}>{article.category}</span>
          <h3 className="card-title-compact">{article.title}</h3>
          <span className="card-meta">{article.readTime}</span>
        </div>
      </article>
    );
  }

  if (variant === 'list') {
    return (
      <article className="card card-list" onClick={() => onOpen(article)}>
        <img className="card-image-list" src={article.image} alt={article.title} />
        <div className="card-body-list">
          <span className="card-category" data-cat={article.category}>{article.category}</span>
          <h3 className="card-title-list">{article.title}</h3>
          <p className="card-excerpt-list">{article.excerpt}</p>
          <div className="card-meta-list">
            <span>{article.author}</span>
            <span className="meta-dot">&bull;</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card" onClick={() => onOpen(article)}>
      <img className="card-image" src={article.image} alt={article.title} />
      <div className="card-body">
        <span className="card-category" data-cat={article.category}>{article.category}</span>
        <h3 className="card-title">{article.title}</h3>
        <p className="card-excerpt">{article.excerpt}</p>
        <div className="card-meta">
          <span>{article.author}</span>
          <span className="meta-dot">&bull;</span>
          <span>{article.date}</span>
        </div>
      </div>
    </article>
  );
}
