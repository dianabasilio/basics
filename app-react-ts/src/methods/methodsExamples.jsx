//map() — El Transformador
//Es el más usado en React. Toma un array y crea uno nuevo con el mismo tamaño, pero con los elementos modificados.

//Uso: Convertir datos (ej. una lista de nombres a etiquetas <li>).

const numeros = [1, 2, 3];
const dobles = numeros.map((n) => n * 2);
// [2, 4, 6]

const tabla3 = numeros.map((n) => n * 3);

const UserList = () => {
  const users = [
    { id: 1, name: "Alex", role: "Admin" },
    { id: 2, name: "Santi", role: "Editor" },
    { id: 3, name: "Lucas", role: "User" },
  ];

  return (
    <div>
      <h2>Lista de Usuarios</h2>
      <ul>
        {/* Usamos map para convertir cada objeto en un <li> */}
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: "10px" }}>
            <strong>{user.name}</strong> - <span>{user.role}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;

//find() — El Buscador
// Busca un elemento y te devuelve el primero que cumpla la condición. Si no encuentra nada, devuelve undefined.

//Uso: Buscar un objeto específico por su ID.

const usuarios = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Santi" },
];
const usuario = usuarios.find((u) => u.id === 2);
// {id: 2, name: 'Santi'}

//3. some() — El Optimista
// Pregunta si al menos uno de los elementos cumple la condición. Devuelve true o false. Es más potente que includes() porque acepta una función (puedes buscar dentro de objetos).

//Uso: Verificar si hay algún producto sin stock en el carrito.

const carrito = [
  { nombre: "PC", stock: 0 },
  { nombre: "Mouse", stock: 5 },
];
const hayAgotados = carrito.some((p) => p.stock === 0);
// true

//4. every() — El Estricto
// Es el hermano de some(), pero solo devuelve true si absolutamente todos cumplen la condición.

//Uso: Validar si todos los campos de un formulario son válidos.

const respuestas = [true, true, false];
const todosOk = respuestas.every((r) => r === true);
// false

//5. reduce() — El Suizo (Multiusos)
// Es el más complejo pero el más poderoso. Sirve para "reducir" todo un array a un solo valor (un número, un objeto, otro array...).

//Uso: Sumar el total de una factura.
const precios = [10, 20, 30];
const total = precios.reduce((acumulador, actual) => acumulador + actual, 0);
// 60

//6. filter() — El Filtrador
// Imagina que filter es un portero de discoteca. Él revisa cada elemento del array y pregunta: "¿Tú cumples esta condición?". Si la respuesta es true, lo deja pasar al nuevo array; si es false, lo ignora.

const productos = [
  { nombre: "Ratón", precio: 15 },
  { nombre: "Teclado", precio: 30 },
  { nombre: "Cable HDMI", precio: 10 },
  { nombre: "Monitor", precio: 200 },
];

// Queremos solo los productos baratos (precio < 20)
const baratos = productos.filter((p) => p.precio < 20);

console.log(baratos);
// Resultado: [{ nombre: "Ratón", precio: 15 }, { nombre: "Cable HDMI", precio: 10 }]
