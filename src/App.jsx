import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.css";
import Button from "react-bootstrap/Button";
import InputGroup from "react-bootstrap/InputGroup";
import FormControl from "react-bootstrap/FormControl";
import ListGroup from "react-bootstrap/ListGroup";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      userInput: "",
      list: [],
    };
  }

  updateInput(value) {
    this.setState({ userInput: value });
  }

  addItem() {
    if (this.state.userInput !== "") {
      const userInput = {
        id: Math.random(),
        value: this.state.userInput,
      };

      const list = [...this.state.list, userInput];

      this.setState({
        list,
        userInput: "",
      });
    }
  }

  deleteItem(key) {
    const list = this.state.list.filter((item) => item.id !== key);
    this.setState({ list });
  }

  editItem = (index) => {
    const todos = [...this.state.list];
    const editedTodo = prompt("Edit your task:");
    if (editedTodo && editedTodo.trim() !== "") {
      todos[index].value = editedTodo;
      this.setState({ list: todos });
    }
  };

  render() {
    return (
      <div
        style={{
          height: "100vh",
          width: "100vw",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          backgroundSize: "cover",
          fontFamily: "'Poppins', sans-serif",
          padding: "20px",
        }}
      >
        {/* Center Card */}
        <div
          style={{
            width: "450px",
            background: "white",
            padding: "35px",
            borderRadius: "18px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          }}
        >
          {/* Title */}
          <h1
            style={{
              textAlign: "center",
              marginBottom: "25px",
              fontWeight: "700",
              fontSize: "2.4rem",
              color: "#4c4c4c",
            }}
          >
            📝 Todo List
          </h1>

          {/* Input */}
          <InputGroup className="mb-4">
            <FormControl
              placeholder="Write something..."
              size="lg"
              value={this.state.userInput}
              onChange={(item) => this.updateInput(item.target.value)}
              style={{
                borderRadius: "10px",
                fontSize: "1.05rem",
                padding: "10px",
              }}
            />
            <Button
              variant="dark"
              size="lg"
              onClick={() => this.addItem()}
              style={{
                marginLeft: "10px",
                borderRadius: "10px",
                paddingLeft: "20px",
                paddingRight: "20px",
                fontWeight: "600",
              }}
            >
              Add
            </Button>
          </InputGroup>

          {/* List Items */}
          <ListGroup>
            {this.state.list.map((item, index) => (
              <ListGroup.Item
                key={index}
                style={{
                  marginBottom: "12px",
                  padding: "15px",
                  borderRadius: "12px",
                  fontSize: "1.1rem",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                {item.value}

                <span>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    style={{ marginRight: "8px", borderRadius: "6px" }}
                    onClick={() => this.deleteItem(item.id)}
                  >
                    Delete
                  </Button>

                  <Button
                    variant="outline-secondary"
                    size="sm"
                    style={{ borderRadius: "6px" }}
                    onClick={() => this.editItem(index)}
                  >
                    Edit
                  </Button>
                </span>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </div>
      </div>
    );
  }
}

export default App;
