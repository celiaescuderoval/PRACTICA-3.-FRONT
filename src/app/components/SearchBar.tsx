"use client";

type Props = {
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
};

const SearchBar = ({ setSearchQuery }: Props) => {
  return (
    <div className="searchBar">
      <input
        type="text"
        placeholder="Buscar producto por título o categoría..."
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;