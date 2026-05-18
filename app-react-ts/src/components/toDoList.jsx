import React, { useState } from "react";
import styled from "styled-components";
import { ThemeProvider } from "./ThemeContext";
import Button from "./Button";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
`;

const Input = styled.input`
  padding: 10px;
  margin: 10px 0;
  width: 300px;
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
`;

const ListItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 300px;
  padding: 10px;
  margin: 5px 0;
  background-color: #f0f0f0;
  text-decoration: ${(props) => (props.completed ? "line-through" : "none")};
`;

const FilterButton = styled.button`
  padding: 10px;
  margin: 5px;
`;

function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  console.log("tasks", tasks);
  console.log("newTask", newTask);
  console.log("filter", filter);

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { text: newTask, completed: false }]);
      setNewTask("");
    }
  };

  const toggleTask = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task,
    );
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((task, i) => i !== index);
    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <Container>
      <h1>To-Do List</h1>
      <div>{} </div>
      <Input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Add a new task"
      />
      <Button onClick={addTask}>
        <div>Add Task</div>
      </Button>
      <div>
        <FilterButton onClick={() => setFilter("all")}>All</FilterButton>
        <FilterButton onClick={() => setFilter("completed")}>
          Completed
        </FilterButton>
        <FilterButton onClick={() => setFilter("pending")}>
          Pending
        </FilterButton>
      </div>
      <List>
        {filteredTasks.map((task, index) => (
          <ListItem key={index} completed={task.completed}>
            <span>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(index)}
              />
              {task.text}
            </span>
            <Button onClick={() => deleteTask(index)}>Delete</Button>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}

export default ToDoList;
