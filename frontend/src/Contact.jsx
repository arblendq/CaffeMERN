import React, { useState, useEffect } from "react";
import { Form, Button, Container, Alert } from "react-bootstrap";
import axios from "axios";

const Contact = () => {
  const [contact, setContact] = useState({
    firstname: "",
    lastname: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { firstname, lastname, email, message } = contact;

    if (!firstname || !lastname || !email || !message) {
      setError("All fields are required!");
      setSuccess("");
      return;
    }

    try {
      await axios.post("http://localhost:5000/addContact", contact, {
        withCredentials: true,
      });

      setSuccess("Message sent successfully!");
      setError("");
      setContact({ firstname: "", lastname: "", email: "", message: "" });
    } catch (err) {
      console.log(err);
      setError("Error submitting contact: " + (err?.response?.data?.message || err.message));
      setSuccess("");
    }
  };

  return (
    <Container className="mt-4">
      <h1>Contact Form</h1>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>First Name</Form.Label>
          <Form.Control
            type="text"
            name="firstname"
            value={contact.firstname}
            onChange={handleChange}
            placeholder="Enter first name"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Last Name</Form.Label>
          <Form.Control
            type="text"
            name="lastname"
            value={contact.lastname}
            onChange={handleChange}
            placeholder="Enter last name"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={contact.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Message</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            name="message"
            value={contact.message}
            onChange={handleChange}
            placeholder="Write your message..."
          />
        </Form.Group>

        <Button variant="dark" type="submit">
          Send
        </Button>
      </Form>
    </Container>
  );
};

export default Contact;
