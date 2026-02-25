


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Container, Card } from "react-bootstrap";

const ReadOne = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {

  const fetchItem = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/readOneItem/${id}`);
      setItem(res.data);
    } catch (err) {
      console.log("Item not found", err);
    }
  };
fetchItem();
  }, [id]);

  if (!item) return <p>Loading...</p>;

  return (
    <Container className="mt-4">
      <Card>
        <Card.Img
          variant="top"
          src={`http://localhost:5000/images/${item.photo}`}
        />
        <Card.Body>
          <Card.Title>{item.itemName}</Card.Title>
          <Card.Text>{item.description}</Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ReadOne;
