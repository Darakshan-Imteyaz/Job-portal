import "./FilterBar.css";

function FilterBar(props) {
  function handleClear() {
    props.setSearchText("");
    props.setLocation("");
    props.setJobType("");
  }

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search by job title or company"
        value={props.searchText}
        onChange={(e) => props.setSearchText(e.target.value)}
      />

      <input
        type="text"
        placeholder="Location (e.g. Pune)"
        value={props.location}
        onChange={(e) => props.setLocation(e.target.value)}
      />

      <select
        value={props.jobType}
        onChange={(e) => props.setJobType(e.target.value)}
      >
        <option value="">All Job Types</option>
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
        <option value="Internship">Internship</option>
      </select>

      <button onClick={handleClear}>Clear</button>
    </div>
  );
}

export default FilterBar;
