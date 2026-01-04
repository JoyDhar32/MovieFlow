import React from "react";

const Filters = ({ filters, setFilters }) => {
  console.log(filters);
  return (
    <section className="filters  text-white px-6 py-4 rounded-lg shadow-md">
      {/* <h2 className="text-xl font-semibold mb-4">Filter Movies</h2> */}

      <div className="flex flex-wrap gap-6 items-center">
        {/* Genre Filter */}
        <label className="flex flex-col">
          <span className="text-sm font-medium mb-1">Genre</span>
          <select
            className="bg-gray-800 text-white border border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={filters.genre}
            onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
          >
            <option value="">All</option>
            <option value="28">Action</option>
            <option value="35">Comedy</option>
            <option value="18">Drama</option>
          </select>
        </label>

        {/* Rating Filter */}
        <label className="flex flex-col">
          <span className="text-sm font-medium mb-1">Min Rating</span>

          <select
            className="bg-gray-800 text-white border border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={filters.rating}
            onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
          >
            <option value="">All</option>
            <option value="9">9</option>
            <option value="8">8</option>
            <option value="7">7</option>
            <option value="6">6</option>
            <option value="5">5</option>
            <option value="4">4</option>
            <option value="3">3</option>
            <option value="2">2</option>
            <option value="1">1</option>
          </select>

          {/* <input
            type="number"
            min="0"
            max="10"
            step="0.1"
            className="bg-gray-800 text-white border border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={filters.rating}
            onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
          /> */}
        </label>

        {/* Year Filter */}
        <label className="flex flex-col">
          <span className="text-sm font-medium mb-1">Release Year</span>
          <input
            type="number"
            min="1900"
            max={new Date().getFullYear()}
            className="bg-gray-800 text-white border border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={filters.year}
            onChange={(e) => setFilters({ ...filters, year: e.target.value })}
          />
        </label>

        <label className="flex flex-col">
          <span className="text-sm font-medium mb-1">Type</span>
          <select
            className="bg-gray-800 text-white border border-gray-600 rounded px-3 py-2"
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="movie">Movie</option>
            <option value="tv">Series</option>
          </select>
        </label>
      </div>
    </section>
  );
};

export default Filters;
