import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SumCard from "./components/SumCard";

function App() {
  const [res, setRes] = useState(0);

  return (
    <>
      <Header />

      <h2 style={{ padding: "20px" }}>
        The result = {res}
      </h2>

      <SumCard a={10} b={20} setRes={setRes} />

      <Footer />
    </>
  );
}

export default App;
