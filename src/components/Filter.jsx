import { useDispatch, useSelector } from 'react-redux';
import { setStatusFilter } from '../redux/filterSlice';

export default function Filter() {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.filter);

  const handleChange = e => {
    dispatch(setStatusFilter(e.target.value));
  };

  return (
    <label className="filter-label">
      Find contacts by name
      <input
        type="text"
        value={filter}
        onChange={handleChange}
        className="filter-input"
      />
    </label>
  );
}