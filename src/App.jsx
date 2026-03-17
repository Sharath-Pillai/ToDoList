import { useState } from "react";
import {
  Container,
  Navbar,
  Button,
  Form,
  Card,
  ListGroup,
  InputGroup,
} from "react-bootstrap";

const ToDo = () => {
  const [input, setInput] = useState("");
  const [showToDo, setShowToDo] = useState([]);
  const [error, setError] = useState("");

  const handleInput = (e) => {
    setInput(e.target.value);
  };

  const handleAddTask = () => {
    if (input.trim() === "") {
      setError("* Please provide input");
    } else {
      setShowToDo([...showToDo, input]);
      setInput("");
      setError("");
    }
  };

  const handleDelete = (index) => {
    setShowToDo(showToDo.filter((_, i) => i !== index));
  };

  return (
    <div className=" min-vh-100 bg-success w-100 ">
      <Container style={{ maxWidth: "900px" }}>
        <div className="w-100 w-sm-100 w-md-75 w-lg-50 pt-5">
          {/* Header */}
          <Navbar bg="dark" variant="dark" className="rounded  px-3 shadow">
            <Container>
              <Navbar.Brand className="fw-bold fs-3">
                📝 To-Do List
              </Navbar.Brand>
              <div className="d-flex gap-2">
                <Button variant="outline-light" size="sm">
                  Dark Mode
                </Button>
                <Button variant="outline-light" size="sm">
                  Menu
                </Button>
              </div>
            </Container>
          </Navbar>

          {/* Card */}
          <Card className="shadow-lg">
            <Card.Body>
              <Card.Title className="text-center mb-4 fs-4 fw-bold text-primary">
                Add Your Tasks
              </Card.Title>

              <InputGroup className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Enter your task..."
                  value={input}
                  onChange={handleInput}
                />
                <Button variant="primary" onClick={handleAddTask}>
                  Add Task
                </Button>
              </InputGroup>

              {error && <p className="text-danger small mb-3">{error}</p>}

              {showToDo.length > 0 ? (
                <ListGroup>
                  {showToDo.map((task, index) => (
                    <ListGroup.Item
                      key={index}
                      className="d-flex justify-content-between align-items-center flex-wrap mb-3 border rounded"
                    >
                      <span className="mb-1">{task}</span>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(index)}
                      >
                        Delete
                      </Button>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              ) : (
                <p className="text-center text-muted mt-3">
                  No tasks added yet. Start by typing above!
                </p>
              )}
            </Card.Body>
          </Card>
        </div>
      </Container>
    </div>
  );
};

export default ToDo;
