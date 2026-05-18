import React, { useState } from "react";

const [isOn, setIsOn] = useState(false);

const toggleSwitch = () => {
  // "Dame lo que sea que tengas ahora y tráeme lo opuesto"
  setIsOn((prev) => !prev);
};

const [items, setItems] = useState([]);

const addItem = () => {
  const newItem = { id: Date.now(), text: "Nuevo ítem" };

  setItems((prevItems) => [...prevItems, newItem]);
};
