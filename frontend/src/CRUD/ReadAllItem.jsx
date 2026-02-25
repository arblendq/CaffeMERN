import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Container, Button, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../Auth/UserContext";

const ReadAllItem = () => {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();
  const { userInfo } = useContext(UserContext);

  const isAdmin = userInfo?.role === "admin";

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get("http://localhost:5000/readAllItem");
      setItems(res.data);
    } catch (err) {
      console.log("Items not read:", err);
      alert("Items not read");
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this item?");
    if (!ok) return;

    try {
      await axios.delete(`http://localhost:5000/deleteOneItem/${id}`);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.log("Delete failed:", err);
      alert("Delete failed");
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Menu</h2>

      <Row>
        {items.map((item) => (
          <Col md={4} key={item._id} className="mb-3">
            <Card>
              <Card.Img
                variant="top"
                src={`http://localhost:5000/images/${item.photo}`}
                alt={item.itemName}
                style={{ height: "220px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{item.itemName}</Card.Title>
                <Card.Text>{item.description}</Card.Text>

                <div className="d-flex gap-2 flex-wrap">
                  <Button
                    variant="dark"
                    onClick={() => navigate(`/readOne/${item._id}`)}
                  >
                    Read
                  </Button>

                  {isAdmin && (
                    <>
                      <Button
                        variant="warning"
                        onClick={() => navigate(`/updateItem/${item._id}`)}
                      >
                        Update
                      </Button>

                      <Button
                        variant="danger"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </Button>
                    </>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ReadAllItem;

