// Snake game:
//    Using your arrow keys (top, left, botton, right)
//    move the snake (red square) 20px every time
//    the user press the key. When the position of the snake
//    matches the position of the food then the food will be moved
//    randomly within the board.

// Challenge:
//    - Convert the snake to a styled-component (line 39)
//    - Convert the food to a styled-component (line 40)
//    - Detect the arrow keys and move the snake within the board
//    - When the snake's position matches food's position move the food randomly within the board
//    - Both snake and food should not move outside the edges of the board
// Notes:
//    - Snake will move only when you press the arrow keys
//    - There's no need to increase the size of the snake
//    - There's no need to use typescript

import styled from "styled-components";
import { useEffect, useState } from "react";
import ToDoList from "./components/toDoList";
import { ThemeProvider } from "./components/ThemeContext";
import Button from "./components/Button";
import DynamicGrid from "./components/DynamicGrid";
import MyForm from "./components/MyForm";
import JustifyContentGuide from "./components/JustifyContentGuide";
import "./App.css";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Board = styled.div`
  width: 400px;
  height: 400px;
  background-color: grey;
  position: relative;
`;

const Snake = styled.div`
  height: 20px;
  width: 20px;
  position: absolute;
  background-color: red;
`;

const Food = styled.div`
  height: 20px;
  width: 20px;
  position: absolute;
  background-color: black;
`;

export default function App() {
  const [snakePosition, setSnakePosition] = useState({ top: 0, left: 0 });
  const [foodPosition, setFoodPosition] = useState({ top: 380, left: 380 });
  const [moveCount, setMoveCount] = useState<number>(0);
  const moveSnake = (e: any) => {
    const arrows = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
    if (!arrows.includes(e.key)) return;

    setMoveCount((prev) => prev + 1);

    if (e.key === "ArrowUp") {
      setSnakePosition((prevPosition) => ({
        ...prevPosition,
        top: Math.max(prevPosition.top - 20, 0),
      }));
    } else if (e.key === "ArrowDown") {
      setSnakePosition((prevPosition) => ({
        ...prevPosition,
        top: Math.min(prevPosition.top + 20, 380),
      }));
    } else if (e.key === "ArrowLeft") {
      setSnakePosition((prevPosition) => ({
        ...prevPosition,
        left: Math.max(prevPosition.left - 20, 0),
      }));
    } else if (e.key === "ArrowRight") {
      setSnakePosition((prevPosition) => ({
        ...prevPosition,
        left: Math.min(prevPosition.left + 20, 380),
      }));
    }
  };

  useEffect(() => {
    const checkCollision = () => {
      // Distancia mínima para considerar que la snake toca la food
      const minDistance = 10;

      // Calcula la distancia entre la snake y la food en ambos ejes
      const distanceX = Math.abs(snakePosition.left - foodPosition.left);
      const distanceY = Math.abs(snakePosition.top - foodPosition.top);

      // Si la distancia en ambos ejes es menor que minDistance, hay colisión o proximidad
      if (distanceX < minDistance && distanceY < minDistance) {
        console.log("Collision or near collision");

        // Mueve la snake a una nueva posición aleatoria
        setSnakePosition((prevPosition) => ({
          ...prevPosition,
          top: Math.floor(Math.random() * 20) * 20,
          left: Math.floor(Math.random() * 20) * 20,
        }));

        // Mueve la food a una nueva posición aleatoria
        setFoodPosition((prevPosition) => ({
          ...prevPosition,
          top: Math.floor(Math.random() * 20) * 20,
          left: Math.floor(Math.random() * 20) * 20,
        }));
      }
    };

    // Llama a la función de verificación de colisión cada vez que la posición de la snake cambia
    checkCollision();
  }, [snakePosition]);

  useEffect(() => {
    window.addEventListener("keydown", moveSnake);

    return () => {
      window.removeEventListener("keydown", moveSnake);
    };
  }, []);

  useEffect(() => {
    const onScroll = (event: any) => console.info("scrolling", event);

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  console.log("snakePosition", snakePosition);

  const columnTitles = ["Título", "Descripción"];
  const data = [
    { id: "1", title: "Item 1", description: "Descripción del item 1" },
    { id: "2", title: "Item 2", description: "Descripción del item 2" },
    { id: "3", title: "Item 3", description: "Descripción del item 3" },
    { id: "4", title: "Item 4", description: "Descripción del item 4" },
    { id: "5", title: "Item 5", description: "Descripción del item 5" },
    { id: "6", title: "Item 6", description: "Descripción del item 6" },
  ];

  return (
    <Container>
      <h1>Snake game</h1>
      <p>Move Count = {moveCount}</p>
      <Board>
        <Snake style={{ top: snakePosition.top, left: snakePosition.left }} />
        <div
          className="Square Food"
          style={{ top: foodPosition.top, left: foodPosition.left }}
        />
      </Board>
      <ThemeProvider>
        <ToDoList></ToDoList>
        <Button onClick={undefined}>Toggle Theme</Button>
      </ThemeProvider>
      <DynamicGrid data={data} columns={2} columnTitles={columnTitles} />
      <p></p>
      <p></p>
      <MyForm></MyForm>
      <p></p>
      <JustifyContentGuide />
    </Container>
  );
}
