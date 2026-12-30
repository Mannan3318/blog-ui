import { Link } from "react-router-dom";

function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <Link to={`/blog/${post.id}`} className="card-image">
        <img src={post.image} alt={post.title} loading="lazy" />
      </Link>

      <div className="card-body">
        <div className="card-top">
          <span className="category">{post.category}</span>
          <span className="read-time">{post.readTime}</span>
        </div>

        <Link to={`/blog/${post.id}`} className="card-title">
          <h2>{post.title}</h2>
        </Link>

        <p>{post.description}</p>

        <div className="card-meta">
          <span>{post.author}</span>
          <span>{post.date}</span>
        </div>

        <Link to={`/blog/${post.id}`} className="read-more">
          Read article →
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;