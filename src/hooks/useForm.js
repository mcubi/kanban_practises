import { useState } from "react";

const useForm = (initialValues) => {
  const [values, setValues] = useState(initialValues);

  // Función genérica para actualizar inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  // Función para resetear el formulario
  const resetForm = () => setValues(initialValues);

  return { values, handleChange, resetForm };
};

export default useForm;
