export default function SearchBar({
  searchText,
  setSearchText,
  isChecked,
  setIsChecked
}) {
  const handleCheckboxChange = (e) => {
    setIsChecked(e.target.checked);
  };

  const handleTextChange = (e) => {
    setSearchText(e.target.value);
  };

  return (
    <form>
      <input
        type="text"
        onChange={handleTextChange}
        value={searchText}
        placeholder="Search..."
      ></input>
      <br />
      <label>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleCheckboxChange}
        />
        Only show products in stock
      </label>
    </form>
  );
}
