import { useSelector } from 'react-redux';
import Contact from './Contact';

export default function ContactList() {
  const contacts = useSelector(state => state.contacts);
  const filter = useSelector(state => state.filter);

  const getVisibleContacts = () => {
    if (!Array.isArray(contacts)) {
      return [];
    }

    const normalizedFilter = typeof filter === 'string' ? filter.toLowerCase() : '';
    return contacts.filter(contact =>
      contact.name && contact.name.toLowerCase().includes(normalizedFilter)
    );
  };

  const visibleContacts = getVisibleContacts();

  return (
    <ul className="contact-list">
      {visibleContacts.map(({ id, name, number }) => (
        <li key={id} className="contact-item">
          <Contact id={id} name={name} number={number} />
        </li>
      ))}
    </ul>
  );
}