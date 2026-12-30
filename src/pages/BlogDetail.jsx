import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import BlogCard from "../components/BlogCard";

function BlogDetail() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);

    async function fetchPost() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}data/posts.json`
        );

        if (!response.ok) {
          throw new Error("Failed to load article.");
        }

        const data = await response.json();

        const selectedPost = data.find(
          (item) => item.id === Number(id)
        );

        if (!selectedPost) {
          throw new Error("Article not found.");
        }

        setPost(selectedPost);

        setRelatedPosts(
          data.filter((item) => item.id !== Number(id)).slice(0, 3)
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="status-message" role="status">
        <div className="spinner"></div>
        <p>Loading article...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="status-message error-message" role="alert">
        <h2>{error || "Article not found"}</h2>

        <Link to="/" className="primary-btn">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <main className="main-container">
      <article className="article-detail">
        <Link to="/" className="back-link">
          ← Back to articles
        </Link>

        <div className="article-header">
          <span className="category">{post.category}</span>

          <h1>{post.title}</h1>

          <p className="article-description">
            {post.description}
          </p>

          <div className="article-meta">
            <div className="author-avatar">
              {post.author.charAt(0)}
            </div>

            <div>
              <strong>{post.author}</strong>
              <p>
                {post.date} · {post.readTime}
              </p>
            </div>
          </div>
        </div>

        <img
          className="article-cover"
          src={post.image}
          alt={post.title}
        />

        <div className="article-content">
          {post.content.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="article-end">
          <span>Thanks for reading.</span>

          <Link to="/" className="read-more">
            Explore more articles →
          </Link>
        </div>
      </article>

      <section className="related-section">
        <div className="section-heading">
          <span className="eyebrow">KEEP EXPLORING</span>
          <h2>More Articles</h2>
        </div>

        <div className="blog-grid">
          {relatedPosts.map((item) => (
            <BlogCard key={item.id} post={item} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default BlogDetail;