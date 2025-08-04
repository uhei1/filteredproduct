import SearchBar from "./SearchBar";
import ProductTable from "./ProductTable";
import products from "./data.json";
import { useState } from "react";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");
  const [isChecked, setIsChecked] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesText = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesStock = isChecked ? product.stocked : true;
    return matchesText && matchesStock;
  });

  return (
    <div>
      <h2>Project</h2>
      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
        isChecked={isChecked}
        setIsChecked={setIsChecked}
      />
      <ProductTable products={filteredProducts} />
    </div>
  );
}

export default App;
