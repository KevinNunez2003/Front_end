import React, { useEffect, useState, useContext } from "react";
import api from "../api/axiosConfig";
import { AuthContext } from "../context/authContext";

const mxnFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
});

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const ProductTable = ({ refreshKey, onEdit }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error al traer productos", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este producto?")) {
      try {
        await api.delete(`/products/${id}`);
        alert("Producto eliminado");
        fetchProducts();
      } catch (error) {
        alert("Error: No tienes permisos");
      }
    }
  };

  if (loading) {
    return (
      <p style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
        Cargando inventario...
      </p>
    );
  }

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "separate",
          borderSpacing: "0 8px",
        }}
      >
        <thead>
          <tr
            style={{
              textAlign: "left",
              color: "#64748b",
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            <th style={{ padding: "1rem" }}>Producto</th>
            <th style={{ padding: "1rem" }}>Tipo</th>
            <th style={{ padding: "1rem" }}>Precio MXN</th>
            <th style={{ padding: "1rem" }}>Precio USD</th>
            {user?.role === "admin" && (
              <th style={{ padding: "1rem", textAlign: "center" }}>Acciones</th>
            )}
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr
              key={p.id}
              style={{
                backgroundColor: "#f8fafc",
                borderRadius: "12px",
                transition: "all 0.2s",
              }}
            >
              <td
                style={{
                  padding: "1rem",
                  borderRadius: "12px 0 0 12px",
                  fontWeight: "600",
                  color: "#1e293b",
                }}
              >
                {p.nombre}
              </td>
              <td style={{ padding: "1rem" }}>
                <span
                  style={{
                    backgroundColor: "#e2e8f0",
                    color: "#475569",
                    padding: "4px 10px",
                    borderRadius: "6px",
                    fontSize: "0.75rem",
                    fontWeight: "700",
                    textTransform: "uppercase",
                  }}
                >
                  {p.tipo}
                </span>
              </td>
              <td style={{ padding: "1rem", color: "#475569" }}>
                {mxnFormatter.format(p.precio_mxn)}
              </td>
              <td
                style={{ padding: "1rem", color: "#16a34a", fontWeight: "700" }}
              >
                {usdFormatter.format(p.precio_usd)}
              </td>

              {user?.role === "admin" && (
                <td
                  style={{
                    padding: "1rem",
                    borderRadius: "0 12px 12px 0",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      justifyContent: "center",
                    }}
                  >
                    <button
                      onClick={() => onEdit(p)}
                      style={{
                        backgroundColor: "#fef3c7",
                        color: "#92400e",
                        padding: "6px 14px",
                        fontSize: "0.85rem",
                      }}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      style={{
                        backgroundColor: "#fee2e2",
                        color: "#991b1b",
                        padding: "6px 14px",
                        fontSize: "0.85rem",
                      }}
                    >
                      Borrar
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
