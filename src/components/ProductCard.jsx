function ProductCard({ product, addToCart }) {
  return (
    <div
      className="
      bg-white
      rounded-xl
      shadow-md
      p-5
      hover:shadow-xl
      transition
      duration-300"
    >
        <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded"
      />
      
      <h2 className="text-xl font-bold">
        {product.name}
      </h2>

      <p className="text-gray-500">
        {product.category}
      </p>

      <p className="text-green-600 text-lg font-semibold mt-2">
        ₹{product.price}
      </p>

      <button
        onClick={addToCart}
        className="
        w-full
        mt-4
        bg-blue-600
        text-white
        py-2
        rounded-lg
        hover:bg-blue-700"
      >
        Add To Cart
      </button>

    </div>
  )
}

export default ProductCard