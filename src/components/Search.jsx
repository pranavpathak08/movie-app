export default function Search({ searchTerm, setSearchTerm }) {
    
    const handleChange = (evt) => {
        setSearchTerm(evt.target.value);
    }
    return (
        <div className="search">
            <div>
            <img src="./search.svg" alt="search" />

            <input
                    type="text"
                    placeholder="Search through 1000 movies"
                    value={searchTerm}
                    onChange={handleChange}
            />
            </div>
            
        </div>
    )
}