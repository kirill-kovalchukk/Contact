import { useDispatch, useSelector } from "react-redux";
import { changeFilter } from "../redux/filterSlice";
import { selectFilter } from "../redux/filterSelectors";

function Filter() {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);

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