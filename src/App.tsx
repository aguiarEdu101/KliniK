import Header from "./components/Header";
import "./index.css";

function App() {
  return (
    <div className="min-h-screen pt-20">
      <Header />
      <main>
        <section id="hero" className="section-container min-h-[calc(100vh-5rem)] flex flex-col justify-center">
          <h1 className="text-primary text-center">KliniK</h1>
          <p className="mt-4 text-lg text-center text-gray-600">
            Setup completo. Pronto para desenvolvimento.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
