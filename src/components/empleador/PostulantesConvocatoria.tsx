import React, { useEffect, useState } from "react";
import { listarPostulantesConvocatoria } from "../../api/api";

/**
 * Lista de postulantes para una convocatoria
 */
const PostulantesConvocatoria: React.FC<{ convocatoriaId: number }> = ({ convocatoriaId }) => {
  const [postulantes, setPostulantes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    listarPostulantesConvocatoria(convocatoriaId)
      .then(setPostulantes)
      .catch((e) => setError(e.message || "Error al cargar postulantes"))
      .finally(() => setLoading(false));
  }, [convocatoriaId]);

  if (loading) return <div>Cargando...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!loading && postulantes.length === 0) {
    return (
      <div>
        <h3>Postulantes</h3>
        <div style={{ color: "#888", margin: "1rem 0" }}>
          No hay postulantes para esta convocatoria.
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3>Postulantes</h3>
      <ul>
        {postulantes.map((p) => (
          <li key={p.id}>
            {p.applicant_email} - Estado: {p.estado} - Etapa: {p.etapa_actual}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostulantesConvocatoria;