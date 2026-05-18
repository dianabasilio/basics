import React, { useState } from "react";

const ControlledForm = () => {
  // 1. El estado guarda los valores reales, no solo la validez
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  // 2. Por cada letra que escribes, el componente SE RE-RENDERIZA por completo
  console.log("Renderizando con datos:", formData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // La validación ocurre en cada render (muy limpio de leer)
  const isValid =
    formData.name.length >= 3 &&
    formData.email.includes("@") &&
    formData.email.includes(".com");

  return (
    <form>
      <input
        name="name"
        value={formData.name} // React controla el valor
        onChange={handleChange}
      />
      <input
        name="email"
        value={formData.email} // React controla el valor
        onChange={handleChange}
      />
      <button disabled={!isValid}>Submit</button>
    </form>
  );
};
