import { useState } from "react";
import debounce from "lodash/debounce"

function SearchBar({ photos, setFilteredPhotos }) {
    const [ query, setQuery ] = useState("");
    const handleSearch = debounce((text)=>{
        setFilteredPhotos(
            photos.filter((p) => p.title.toLowerCase().includes(text.toLowerCase()))
        );
    },500);
    return (
        <input
        type="text" placeholder="Search Photos..." className="p-2 border rounded-lg w-1/2"
        value={query}
        onChange={(e)=>{
            setQuery(e.target.value);
            handleSearch(e.target.value);
        }}
        />
    );
}
export default SearchBar;