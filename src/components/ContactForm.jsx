import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../redux/contactsSlice';
import { nanoid } from 'nanoid';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  
  const dispatch = useDispatch();
  const stateContacts = useSelector(state => state.contacts);
  const contacts = Array.isArray(stateContacts) 
    ? stateContacts 
    : (stateContacts?.contacts || []);

  const handleSubmit = e => {
    e.preventDefault();

    if (name.trim() === '' || number.trim() === '') return;

    const isExist = contacts.some(
      contact => contact.name && contact.name.toLowerCase() === name.toLowerCase()
    );

    if (isExist) {
      alert(`${name} is already in contacts.`);
      return;
    }

    dispatch(addContact({ id: nanoid(), name, number }));
    
    setName('');
    setNumber('');
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="form-label">
        Name
        <input
          type="text"
          name="name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          className="form-input"
        />
      </label>
      <label className="form-label">
        Number
        <input
          type="tel"
          name="number"
          value={number}
          onChange={e => setNumber(e.target.value)}
          required
          className="form-input"
        />
      </label>
      <button type="submit" className="form-button">Add contact</button>
    </form>
  );
}