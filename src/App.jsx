
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Routes, Route, NavLink, Navigate } from "react-router-dom";
import { refreshUser } from "./redux/authSlice";
import { fetchContacts } from "./redux/contactsSlice";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import Filter from "./components/Filter";
import Auth from "./Auth";
import "./App.css";

function Contacts() {
  const dispatch = useDispatch();
  const loading = useSelector(state => state.contacts.isLoading);
  const error = useSelector(state => state.contacts.error);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <main>
      <h1>Phonebook</h1>
      <ContactForm />
      <h2>Contacts</h2>
      <Filter />
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <ContactList />
    </main>
  );
}

export default function App() {
  const dispatch = useDispatch();
  const { token, isLoggedIn, isRefreshing } = useSelector(state => state.auth);

  useEffect(() => {
    if (token && !isLoggedIn) dispatch(refreshUser());
  }, [dispatch, token, isLoggedIn]);

  if (token && !isLoggedIn && !isRefreshing) {
    return <p>Restoring session...</p>;
  }

  return (
    <>
      <nav style={{ display: "flex", gap: 20, padding: 20 }}>
        <NavLink to="/">Home</NavLink>
        {isLoggedIn ? (
          <>
            <NavLink to="/contacts">Contacts</NavLink>
            <Auth mode="menu" />
          </>
        ) : (
          <>
            <NavLink to="/register">Register</NavLink>
            <NavLink to="/login">Login</NavLink>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<h1>Welcome to Phonebook!</h1>} />
        <Route path="/register" element={
          isLoggedIn ? <Navigate to="/contacts" replace /> : <Auth mode="register" />
        } />
        <Route path="/login" element={
          isLoggedIn ? <Navigate to="/contacts" replace /> : <Auth mode="login" />
        } />
        <Route path="/contacts" element={
          isLoggedIn ? <Contacts /> : <Navigate to="/login" replace />
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
