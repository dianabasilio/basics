//¿Qué hace e.stopPropagation()?
//Corta el flujo en la fase de Bubbling. Le dice al navegador: "Detente aquí, no dejes que este evento siga subiendo a mis padres".

//Ejemplo de la vida real: El "Card" con un botón de "Eliminar"
//Imagina una tarjeta que al darle clic te lleva a los detalles del producto, pero dentro tiene un botón para eliminar.

const Card = () => {
  const goToDetails = () => console.log("Yendo a detalles...");

  const deleteItem = (e) => {
    // Si no pones esto, al borrar el item también se disparará goToDetails()
    e.stopPropagation();
    console.log("Eliminando item...");
  };

  return (
    <div onClick={goToDetails} style={{ padding: "20px", border: "1px solid" }}>
      <h3>Producto Pro</h3>
      <button onClick={deleteItem}>Eliminar</button>
    </div>
  );
};

//Diferencia con e.preventDefault()
//Es común confundirlos en la entrevista:

//stopPropagation(): Evita que los padres se enteren del evento.

//preventDefault(): Evita que el navegador haga su acción por defecto (ej. no recargar la página en un form, no seguir un link <a>).

// Example 1: Form — without preventDefault the page reloads on submit
export const LoginForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault(); // stops the browser from reloading the page
    console.log("Submitting form with JS, no page reload");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="username" />
      <button type="submit">Login</button>
    </form>
  );
};

// Example 2: Link — without preventDefault the browser follows the href
export const CustomLink = () => {
  const handleClick = (e) => {
    e.preventDefault(); // stops navigation
    console.log("Link clicked, but browser did NOT navigate");
  };

  return (
    <a href="https://google.com" onClick={handleClick}>
      Click me (won't navigate)
    </a>
  );
};

// Quick mental model:
// stopPropagation → stops the event from travelling UP the component tree (parent handlers won't fire)
// preventDefault  → stops the BROWSER from doing what it normally does for that event
