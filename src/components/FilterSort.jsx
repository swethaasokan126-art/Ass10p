function FilterSort({
  category,
  setCategory,
  sortOption,
  setSortOption
}) {
  return (
    <div className="flex gap-4">

      <select
        value={category}
        onChange={(e)=>
          setCategory(e.target.value)
        }
        className="border p-2"
      >
        <option value="All">
          All
        </option>
        <option value="Electronics">
          Electronics
        </option>
        <option value="Fashion">
          Fashion
        </option>
        
      </select>

      <select
        value={sortOption}
        onChange={(e)=>
          setSortOption(e.target.value)
        }
        className="border p-2"
      >
        <option value="">
          Sort
        </option>

        <option value="price">
          Price
        </option>

        <option value="name">
          Name
        </option>
      </select>

    </div>
  )
}

export default FilterSort