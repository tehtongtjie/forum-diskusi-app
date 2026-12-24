import PropTypes from 'prop-types';

export default function CategoryFilter({ categories, selected, onChange }) {
  return (
    <label className="filter" htmlFor="category-filter">
      Kategori
      <select
        id="category-filter"
        value={selected}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Semua kategori</option>
        {categories.map((category) => (
          <option key={category} value={category}>{category}</option>
        ))}
      </select>
    </label>
  );
}

CategoryFilter.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  selected: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};
