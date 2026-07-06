import { useState } from "react"

import productsData from "./components/data/products.js";

import Navbar from "./components/Navbar"
import SearchBar from "./components/SearchBar"
import FilterSort from "./components/FilterSort"
import ProductList from "./components/ProductList"
import Cart from "./components/Cart"

function App() {

  const [search,setSearch] =
  useState("")

  const [category,setCategory] =
  useState("All")

  const [sortOption,setSortOption] =
  useState("")

  const [cartCount,setCartCount] =
  useState(0)

  const addToCart = () => {
    setCartCount(cartCount + 1)
  }

  let filteredProducts =
  productsData.filter((product)=>
    product.name
    .toLowerCase()
    .includes(search.toLowerCase())
    &&
    (
      category === "All" ||
      product.category === category
    )
  )

  if(sortOption === "price"){
    filteredProducts.sort(
      (a,b)=>a.price-b.price
    )
  }

  if(sortOption === "name"){
    filteredProducts.sort(
      (a,b)=>
      a.name.localeCompare(b.name)
    )
  }

  return (
  <div className="min-h-screen bg-gray-100">
    <Navbar cartCount={cartCount} />

    <div className="max-w-7xl mx-auto p-6">

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="mt-4 mb-6">
        <FilterSort
          category={category}
          setCategory={setCategory}
          sortOption={sortOption}
          setSortOption={setSortOption}
        />
      </div>

      <ProductList
        products={filteredProducts}
        addToCart={addToCart}
      />

    </div>
  </div>
)}

export default App