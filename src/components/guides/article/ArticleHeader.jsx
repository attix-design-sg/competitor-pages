import { articleMeta } from '../../../data/article.js';

export default function ArticleHeader() {
  const { category, title, description, author, authorTitle, date, readTime, wordCount } =
    articleMeta;

  return (
    <header className="article-header">
      <span className="category-badge">{category}</span>
      <h1 className="article-title">{title}</h1>
      <p className="article-description">{description}</p>
      <div className="article-meta">
        <div className="meta-author">
          <div className="author-avatar">A</div>
          <div className="meta-author-info">
            <span className="meta-author-name">{author}</span>
            <span className="meta-author-title">{authorTitle}</span>
          </div>
        </div>
        <div className="meta-divider" />
        <span className="meta-item">📅 {date}</span>
        <div className="meta-divider" />
        <span className="meta-item">⏱ {readTime}</span>
        <div className="meta-divider" />
        <span className="meta-item">📝 {wordCount}</span>
      </div>
    </header>
  );
}
