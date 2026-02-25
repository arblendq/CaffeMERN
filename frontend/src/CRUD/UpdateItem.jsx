


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Form, Button } from "react-bootstrap";

const UpdateItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);
  const [currentPhoto, setCurrentPhoto] = useState("");

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/readOneItem/${id}`);
        setItemName(res.data.itemName || "");
        setDescription(res.data.description || "");
        setCurrentPhoto(res.data.photo || "");
      } catch (err) {
        console.log("Item not read:", err);
        alert("Failed to load item");
      }
    };

    fetchItem();
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("itemName", itemName);
      formData.append("description", description);
      if (photo) formData.append("photo", photo);

      await axios.put(`http://localhost:5000/updateOneItem/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/menu");
    } catch (err) {
      console.log("Update error:", err);
      alert(err?.response?.data || "Update failed");
    }
  };

  return (
    <Container className="mt-4">
      <h2>Edit Item</h2>

      {currentPhoto && (
        <img
          src={`http://localhost:5000/images/${currentPhoto}`}
          alt="Current"
          className="img-fluid mb-3"
          style={{ maxHeight: "250px", objectFit: "cover" }}
        />
      )}

      <Form onSubmit={submitHandler} encType="multipart/form-data">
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
          <Form.Label>New Photo (optional)</Form.Label>
          <Form.Control
            type="file"
            accept=".png,.jpg,.jpeg"
            onChange={(e) => setPhoto(e.target.files[0])}
          />
        </Form.Group>

        <Button type="submit" variant="warning">
          Update
        </Button>
      </Form>
    </Container>
  );
};

export default UpdateItem;

