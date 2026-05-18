import React from "react";
import "./DynamicGrid.css";

// Definimos el tipo de cada item en el array de data
interface GridItem {
  id: string; // ID único para cada item
  title: string;
  description: string;
}

// Definimos las props del componente
interface DynamicGridProps {
  data: GridItem[]; // Array de objetos GridItem
  columns: number; // Número de columnas
  columnTitles: string[]; // Títulos de las columnas
}

// El componente recibe data, columns, y columnTitles como props
const DynamicGrid: React.FC<DynamicGridProps> = ({
  data,
  columns,
  columnTitles,
}) => {
  return (
    <div
      className="grid-container"
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {/* Renderizamos los títulos de las columnas */}
      {columnTitles.map((title) => (
        <div key={title} className="grid-header">
          {title}
        </div>
      ))}

      {/* Renderizamos el contenido de la cuadrícula */}
      {data.map((item) => (
        <div key={item.id} className="grid-item">
          <div className="item-content">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DynamicGrid;
