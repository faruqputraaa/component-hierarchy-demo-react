import { useState } from 'react'
import './App.css'
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import ProductCard from "./components/ProductCard";

function App() {
  const product = [{
    name: "Laptop Gaming",
    price: "15.000.000"
  },
{
    name: "Smartphone",
    price: "5.000.000"
}];

  return (
    <div>
      <Header />

      <MainContent>
        {product.map((item, index) => (
          <ProductCard
            key={index}
            name={item.name}
            price={item.price}
          />
        ))}
      </MainContent>
    </div>
  );
}

export default App;