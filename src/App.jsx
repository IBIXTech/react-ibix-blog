import "./App.css";
import Contact from "./components/Contact/contact";
import Header from "./components/Header/header";
import Home from "./components/Home/home";
import Products from "./components/Products/products";

function App() {
  return (
    <div className="app-container">
      <Header />
      <Home />
      <Products />
      <Contact />
    </div>
  );
}

export default App;
