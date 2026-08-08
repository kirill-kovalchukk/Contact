import { useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../redux/contactsSlice";

function ContactForm() {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = e => {
    e.preventDefault();

    dispatch(
      addContact({
        name,
        number,
      })
    );

    setName("");
    setNumber("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />

      <input
        type="tel"
        name="number"
        placeholder="Phone"
        value={number}
        onChange={e => setNumber(e.target.value)}
        required
      />

      <button type="submit">Add contact</button>
    </form>
  );
}

export default ContactForm;