import { useDispatch, useSelector } from "react-redux";
import { changeFilter } from "../redux/filterSlice";

function Filter() {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.filter);

  return (
    <input
      type="text"
      placeholder="Find contacts by name"
      value={filter}
      onChange={e => dispatch(changeFilter(e.target.value))}
    />
  );
}

export default Filter;