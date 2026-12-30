import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";

import "./App.css";
import "./styles/Blog.css";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app">
        <Navbar />

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/blog/:id"
              element={<BlogDetail />}
            />

            <Route
              path="*"
              element={
                <div className="status-message">
                  <h1>404</h1>
                  <p>Page not found.</p>

                  <Link to="/" className="primary-btn">
                    Back to home
                  </Link>
                </div>
              }
            />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;