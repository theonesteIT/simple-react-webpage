import React from 'react';
import '../style.css';

function Header() {
  return (
    <header className="header">
      <h1>Welcome to My React App</h1>
      <h2>Learn React with Ease</h2>
      <nav>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <h2>Build Modern Websites with React</h2>
      <p>React helps you create fast and reusable user interfaces.</p>
      <button>Get Started</button>
    </section>
  );
}

function About() {
  return (
    <section className="about">
      <h2>About Us</h2>
      <p>
        This simple page is built with React to help beginners understand
        components, structure, and styling.
      </p>
    </section>
  );
}

function Services() {
  return (
    <section className="services">
      <h2>Our Services</h2>
      <ul>
        <li> React Tutorials</li>
        <li> Hands-on Projects</li>
        <li> Beginner-friendly Guides</li>
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 My React App | Built with  using React</p>
    </footer>
  );
}

export default function Index() {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Services />
      <Footer />
    </div>
  );
}
