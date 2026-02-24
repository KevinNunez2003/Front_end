import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";

const ProductForm = ({ onProductAdded, productToEdit }) => {
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    tipo: "Perifericos",
    disponibilidad: true,
    precio: "",
  });

  // Si productToEdit tiene datos, los cargamos en el formulario
  useEffect(() => {
    if (productToEdit) {
      setFormData({
        nombre: productToEdit.nombre,
        descripcion: productToEdit.descripcion,
        tipo: productToEdit.tipo,
        disponibilidad: productToEdit.disponibilidad,
        precio: productToEdit.precio_mxn, // Usamos el precio original de la DB
      });
    }
  }, [productToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (productToEdit) {
        // MODO EDICIÓN: Petición PUT al ID específico
        await api.put(`/products/${productToEdit.id}`, formData);
        alert("¡Producto actualizado con éxito!");
      } else {
        // MODO CREACIÓN: Petición POST normal
        await api.post("/products", formData);
        alert("¡Producto registrado con éxito!");
      }

      // Limpiamos el formulario después de la acción
      setFormData({
        nombre: "",
        descripcion: "",
        tipo: "Perifericos",
        disponibilidad: true,
        precio: "",
      });

      onProductAdded(); // Refresca la tabla y limpia el estado en Dashboard
    } catch (error) {
      alert(
        "Error en la operación: " +
          (error.response?.data?.mensaje || "Error de red"),
      );
    }
  };

  return (
    <form
      className="card"
      onSubmit={handleSubmit}
      style={{ marginBottom: "30px", maxWidth: "100%" }}
    >
      {/* Título dinámico según la acción */}
      <h3>
        {productToEdit ? "Editar Producto" : "Nueva Solicitud de Producto"}
      </h3>

      <input
        type="text"
        placeholder="Nombre del producto"
        value={formData.nombre}
        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Descripción"
        value={formData.descripcion}
        onChange={(e) =>
          setFormData({ ...formData, descripcion: e.target.value })
        }
        required
      />
      <input
        type="number"
        placeholder="Precio en MXN"
        value={formData.precio}
        onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
        required
      />

      <select
        value={formData.tipo}
        onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
        style={{ width: "100%", padding: "10px", margin: "10px 0" }}
      >
        <option value="Perifericos">Perifericos</option>
        <option value="Componentes">Componentes</option>
        <option value="Consolas">Consolas</option>
        <option value="Fuentes de Energiá">Fuentes de Energiá</option>
      </select>

      {/* Botón dinámico: Cambia de color y texto si estamos editando */}
      <button
        type="submit"
        style={{
          backgroundColor: productToEdit ? "#ffc107" : "#007bff",
          color: productToEdit ? "black" : "white",
        }}
      >
        {productToEdit ? "Actualizar Cambios" : "Enviar Solicitud"}
      </button>

      {/* Botón opcional para cancelar edición */}
      {productToEdit && (
        <button
          type="button"
          onClick={() => onProductAdded()}
          style={{ backgroundColor: "#6c757d", marginTop: "10px" }}
        >
          Cancelar Edición
        </button>
      )}
    </form>
  );
};

export default ProductForm;
