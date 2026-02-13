import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Product from "./components/Product";

function App() {

  const [products, setProducts] = useState([
    {id:1, name:"Laptop", price:100, originalPrice:100},
    {id:2, name:"Phone", price:200, originalPrice:200},
    {id:3, name:"Headphones", price:300, originalPrice:300}
  ]);

  const increasePrice = (id) => {
    const updatedProducts = products.map(product =>
      product.id === id
        ? {...product, price: product.price + 10}
        : product
    );

    setProducts(updatedProducts);
  };

  const decreasePrice = (id) => {
    const updatedProducts = products.map(product =>
      product.id === id
        ? {...product, price: Math.max(0, product.price - 10)}
        : product
    );


    
    setProducts(updatedProducts);
  };

  const resetPrice = (id) => {
    const updatedProducts = products.map(product =>
      product.id === id
        ? {...product, price: product.originalPrice}
        : product
    );

    setProducts(updatedProducts);
  };

 
  const totalPrice = products.reduce(
    (total, product) => total + product.price, 0
  );

  return (
    <div>

      <Header />

      <h2 style={{textAlign:"center"}}>
        Total Price: ${totalPrice}
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          padding: "20px"
        }}
      >
        {products.map(product => (
          <Product
            key={product.id}
            name={product.name}
            price={product.price}
            onIncrease={() => increasePrice(product.id)}
            onDecrease={() => decreasePrice(product.id)}
            onReset={() => resetPrice(product.id)}
          />
        ))}
      </div>

      <Footer />

    </div>
  );
}

export default App;
