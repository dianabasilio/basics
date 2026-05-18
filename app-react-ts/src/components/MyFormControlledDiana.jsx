import React, { useState } from "react";

const MyFormDiana = () => {
  const initialForm = {
    name: "",
    email: "",
  };

  const [form, setForm] = useState(initialForm);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      console.log("form is valid");
    } else {
      console.log("form is not valid");
    }
  };

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isValid =
    form.name.length >= 3 &&
    form.email.includes("@") &&
    form.email.includes(".");
  return (
    <>
    <form onSubmit={handleSubmit}>
      <label>
        Name{" "}
        <input
          name="name"
          type="text"
          value={form.name}
          onChange={handleOnChange}
        />
      </label>
      <label>
        Email{" "}
        <input
          name="email"
          type="text"
          value={form.email}
          onChange={handleOnChange}
        />
      </label>
      <button disabled={!isValid}> Submit</button>
    </form>

    <section style={{ marginTop: "2rem", fontFamily: "sans-serif" }}>
      <h2>1. La Diferencia en Resumen</h2>
      <table border="1" cellPadding="10" cellSpacing="0" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0" }}>
            <th>Característica</th>
            <th>Interface</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Uso principal</strong></td>
            <td>Definir la estructura (forma) de <strong>objetos</strong>.</td>
            <td>Definir <strong>cualquier cosa</strong> (uniones, alias, objetos).</td>
          </tr>
          <tr>
            <td><strong>Extensibilidad</strong></td>
            <td>Se heredan con <code>extends</code>.</td>
            <td>Se combinan con <code>&amp;</code> (intersección).</td>
          </tr>
          <tr>
            <td><strong>Merging</strong></td>
            <td>Si defines dos con el mismo nombre, se <strong>fusionan</strong>.</td>
            <td>Si defines dos con el mismo nombre, da <strong>error</strong>.</td>
          </tr>
          <tr>
            <td><strong>Versatilidad</strong></td>
            <td>Limitada a objetos.</td>
            <td>Alta (permite uniones como <code>string | number</code>).</td>
          </tr>
        </tbody>
      </table>
    </section>
    </>
  );
};

export default MyFormDiana;
