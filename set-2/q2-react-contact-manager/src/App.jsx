import React, { Component, useState } from 'react';

// ---- Functional component: ContactList ----
function ContactList({ contacts }) {
  return (
    <div className="box">
      <h3>{`Contacts (${contacts.length})`}</h3>
      {contacts.length === 0 && <p>No contacts yet.</p>}
      {contacts.map((contact) => {
        // ES6 object destructuring
        const { id, name, phone, email } = contact;
        return (
          <div className="contact" key={id}>
            <b>{name}</b> - {phone} - {email}
          </div>
        );
      })}
    </div>
  );
}

// ---- Class component: ContactForm ----
class ContactForm extends Component {
  state = { name: '', phone: '', email: '' };

  handleChange = (e) => {
    const { name, value } = e.target;          // destructuring
    this.setState({ [name]: value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, email } = this.state;
    if (!name || !phone || !email) {
      alert('Please fill all fields');
      return;
    }
    this.props.addContact({ name, phone, email });
    this.setState({ name: '', phone: '', email: '' });
  };

  render() {
    const { name, phone, email } = this.state;
    // JSX template for the contact form
    return (
      <form className="form" onSubmit={this.handleSubmit}>
        <h3>Add Contact</h3>
        <input name="name"  placeholder="Name"  value={name}  onChange={this.handleChange} />
        <input name="phone" placeholder="Phone" value={phone} onChange={this.handleChange} />
        <input name="email" placeholder="Email" value={email} onChange={this.handleChange} />
        <button type="submit">Add</button>
      </form>
    );
  }
}

// ---- App ----
function ContactManager() {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Ravi', phone: '9876543210', email: 'ravi@mail.com' },
  ]);

  const addContact = (contact) => {
    setContacts([...contacts, { id: Date.now(), ...contact }]);   // spread operator
  };

  // JSX template for the header
  const header = (
    <div className="header">
      <h1>Contact Manager</h1>
    </div>
  );

  return (
    <div>
      {header}
      <div className="container">
        <ContactForm addContact={addContact} />
        <ContactList contacts={contacts} />
      </div>
    </div>
  );
}

export default ContactManager;
