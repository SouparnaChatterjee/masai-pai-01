function SortDropdown({ setSortOrder }){
    return(
        <select className="p-2 border roundeed-lg" onChange={(e) => setSortOrder(e.target.value)}>
            <option value="asc"> Sort Ascending</option>
        </select>
    );
}
export default SortDropdown;