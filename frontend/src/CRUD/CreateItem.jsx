


import React, { useState } from "react";
import axios from "axios";
import { Container, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const CreateItem = () => {
  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("itemName", itemName);
    formData.append("description", description);
    formData.append("photo", photo);

    try {
      await axios.post("http://localhost:5000/addItem", formData);
      navigate("/menu");
    } catch (err) {
      console.log("Item not created", err);
    }
  };

  return (
    <Container className="mt-4">
      <h2>Add Item</h2>
      <Form onSubmit={submitHandler}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Photo</Form.Label>
          <Form.Control
            type="file"
            onChange={(e) => setPhoto(e.target.files[0])}
            required
          />
        </Form.Group>

        <Button type="submit">Create</Button>
      </Form>
    </Container>
  );
};

export default CreateItem;
