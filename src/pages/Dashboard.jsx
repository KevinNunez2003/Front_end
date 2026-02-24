import React, { useContext, useState } from "react";
import { AuthContext } from "../context/authContext"; // Corregido: AuthContext con A mayúscula
import ProductTable from "../components/ProductTable";
import ProductForm from "../components/ProductForm";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [refresh, setRefresh] = useState(0);
  const [productToEdit, setProductToEdit] = useState(null);

  const handleRefresh = () => {
    setRefresh((prev) => prev + 1);
    setProductToEdit(null); // Limpia la edición tras guardar
  };

  return (
    <div className="container">
      {/* Header Estilizado */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2rem",
          backgroundColor: "white",
          padding: "1rem 2rem",
          borderRadius: "12px",
          boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
        }}
      >
        <div>
          <h2 style={{ marginBottom: "0.2rem", fontSize: "1.5rem" }}>
            Panel de Gestión
          </h2>
          <p style={{ margin: 0, color: "#64748b", fontSize: "0.9rem" }}>
            Bienvenido, <strong>{user?.username}</strong> •
            <span
              style={{
                marginLeft: "8px",
                padding: "2px 8px",
                backgroundColor: "#f1f5f9",
                borderRadius: "4px",
                textTransform: "capitalize",
              }}
            >
              {user?.role}
            </span>
          </p>
        </div>
        <button
          onClick={logout}
          style={{
            backgroundColor: "#fee2e2",
            color: "#991b1b",
            padding: "0.6rem 1.2rem",
            fontSize: "0.9rem",
          }}
        >
          Cerrar Sesión
        </button>
      </header>

      {/* Grid de 2 Columnas: Formulario a la izquierda, Tabla a la derecha */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "350px 1fr",
          gap: "2rem",
          alignItems: "start",
        }}
      >
        <aside>
          <div className="card">
            <ProductForm
              onProductAdded={handleRefresh}
              productToEdit={productToEdit}
            />
          </div>
        </aside>

        <main className="card">
          <h3
            style={{
              borderBottom: "1px solid #e2e8f0",
              paddingBottom: "1rem",
              marginBottom: "1.5rem",
            }}
          >
            Inventario de Productos
          </h3>
          <ProductTable refreshKey={refresh} onEdit={setProductToEdit} />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
