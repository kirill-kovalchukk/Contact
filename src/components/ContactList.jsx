import { useSelector } from "react-redux";
import Contact from "./Contact";

import { selectContacts } from "../redux/contactsSelectors";
import { selectFilter } from "../redux/filterSelectors";

function ContactList() {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectFilter);

  const visibleContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <ul>
      {visibleContacts.map(contact => (
        <Contact key={contact.id} contact={contact} />
      ))}
    </ul>
  );
}

export default ContactList;