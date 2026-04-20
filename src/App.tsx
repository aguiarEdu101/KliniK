import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import "./index.css";

function App() {
  return (
    <div className="min-h-screen pt-20">
      <Header />
      <main>
        <Hero />
        <About />
      </main>
    </div>
  );
}

export default App;
