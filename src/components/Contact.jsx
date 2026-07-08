import { useDispatch } from 'react-redux';
import { deleteContact } from '../redux/contactsSlice';
import PropTypes from 'prop-types';

export default function Contact({ id, name, number }) {
  const dispatch = useDispatch();

  return (
    <div className="contact-wrapper">
      <p className="contact-text">{name}: {number}</p>
      <button
        type="button"
        className="delete-button"
        onClick={() => dispatch(deleteContact(id))}
      >
        Delete
      </button>
    </div>
  );
}

Contact.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  number: PropTypes.string.isRequired,
};