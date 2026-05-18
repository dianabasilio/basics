// 1. Summary of Differences
//
// | Feature        | Interface                                        | Type                                               |
// |----------------|--------------------------------------------------|----------------------------------------------------|
// | Main use       | Define the structure (shape) of objects.         | Define anything (unions, aliases, objects).        |
// | Extensibility  | Extended with `extends`.                         | Combined with `&` (intersection).                  |
// | Merging        | Two with the same name merge automatically.      | Two with the same name causes an error.            |
// | Versatility    | Limited to objects.                              | High (allows unions like `string | number`).       |

// 2. Simple Examples
// With interface (ideal for objects and components)
// Feels like "adding pieces" to a contract.

interface Vehiculo {
  marca: string;
}

// Extending the interface
interface Coche extends Vehiculo {
  puertas: number;
}

const miCoche: Coche = {
  marca: "Toyota",
  puertas: 5,
};

// With type (ideal for logic and flexibility)
// Feels like creating a "formula" or an alias.

// Simple type alias
type Color = "rojo" | "azul" | "verde";

// Union type (interface cannot do this)
type Resultado = string | number;

// Combination (intersection)
type Usuario = { nombre: string } & { id: number };

const usuario: Usuario = {
  nombre: "Santi",
  id: 101,
};

// 3. When to use each one? (Golden rule)
// Use interface for 90% of your objects, especially for React component Props and
// data models coming from an API. It is more readable and TypeScript processes it slightly faster.

// Use type when you need unions (e.g. status: "loading" | "error") or when you need
// aliases for non-object types (like a specific string literal).

// Use TYPE for state because it is a union of options
type ButtonVariant = "primary" | "secondary" | "danger";

// Use INTERFACE for component props
interface ButtonProps {
  label: string;
  variant: ButtonVariant; // mixing both
}

const MyButton = ({ label, variant }: ButtonProps) => {
  return <button className={variant}>{label}</button>;
};
