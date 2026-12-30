import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import BlogCard from "../components/BlogCard";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const location = useLocation();

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}data/posts.json`
        );

        if (!response.ok) {
          throw new Error("Failed to load articles.");
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  useEffect(() => {
    if (location.hash === "#articles" && !loading) {
      document.getElementById("articles")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [location.hash, loading]);

  const categories = [
    "All",
    ...new Set(posts.map((post) => post.category)),
  ];

  const filteredPosts = posts.filter((post) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query);

    const matchesCategory =
      category === "All" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  const featuredPost = posts[0];

  return (
    <main className="main-container">
      <section className="hero">
        <span className="eyebrow">THE TECHNOLOGY JOURNAL</span>

        <h1>
          Stay curious.
          <br />
          <span>Stay ahead.</span>
        </h1>

        <p>
          Discover insights, ideas and stories from the world
          of technology, programming and digital innovation.
        </p>

        <a href="#articles" className="primary-btn">
          Explore articles →
        </a>
      </section>

      {loading && (
        <div className="status-message" role="status">
          <div className="spinner"></div>
          <p>Loading articles...</p>
        </div>
      )}

      {error && (
        <div className="status-message error-message" role="alert">
          <h2>Something went wrong</h2>
          <p>{error}</p>

          <button
            className="primary-btn"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          {featuredPost && (
            <section className="featured-section">
              <div className="section-heading">
                <span className="eyebrow">EDITOR'S PICK</span>
                <h2>Featured Story</h2>
              </div>

              <div className="featured-card">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                />

                <div className="featured-content">
                  <span className="category">
                    {featuredPost.category}
                  </span>

                  <h2>{featuredPost.title}</h2>
                  <p>{featuredPost.description}</p>

                  <div className="featured-meta">
                    {featuredPost.author} · {featuredPost.readTime}
                  </div>

                  <Link
                    to={`/blog/${featuredPost.id}`}
                    className="primary-btn"
                  >
                    Read full story →
                  </Link>
                </div>
              </div>
            </section>
          )}

          <section className="articles-section" id="articles">
            <div className="section-heading">
              <span className="eyebrow">DISCOVER MORE</span>
              <h2>Latest Articles</h2>
            </div>

            <div className="filter-bar">
              <div className="categories">
                {categories.map((item) => (
                  <button
                    key={item}
                    className={
                      category === item
                        ? "filter-btn active"
                        : "filter-btn"
                    }
                    onClick={() => setCategory(item)}
                    aria-pressed={category === item}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <input
                type="search"
                className="search-input"
                placeholder="Search articles..."
                aria-label="Search articles"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <p className="result-count">
              Showing {filteredPosts.length} articles
            </p>

            {filteredPosts.length > 0 ? (
              <div className="blog-grid">
                {filteredPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="status-message">
                <h2>No articles found</h2>
                <p>Try another search or category.</p>

                <button
                  className="primary-btn"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default Home;