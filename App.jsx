import { useEffect } from "react";
import "./App.css";

export default function App() {
  useEffect(() => {
    // Attach event listeners for buttons
    document.querySelectorAll(".btn").forEach((button) => {
      button.addEventListener("click", () => {
        alert(`Redirecting to ${button.innerText} page...`);
        // You can replace alert with navigation logic later
        // window.location.href = "/user-login";
      });
    });
  }, []);

  return (
    <div>
      {/* Header / Navigation Bar */}
      <header>
        <div className="logo">
          Shop<span>Sphere</span>
        </div>
        <nav>
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
        <div className="auth-buttons">
          <button className="btn user">User Login</button>
          <button className="btn admin">Admin Login</button>
          <button className="btn seller">Seller Login</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Welcome to <span>ShopSphere</span>
          </h1>
          <p>Your one-stop marketplace for everything you love</p>
          <button className="explore-btn">Explore Now</button>
        </div>
      </section>
    </div>
  );
}
