import React, { useEffect, useState } from "react";

/**
 * Lista de notificaciones para el empleador
 */
const NotificacionesEmpleador: React.FC = () => {
  const [notificaciones, setNotificaciones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/emp/notificaciones/`)
      .then((r) => r.json())
      .then(setNotificaciones)
      .catch(() => setError("Error al cargar notificaciones"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h3>Notificaciones</h3>
      <ul>
        {notificaciones.map((n) => (
          <li key={n.id}>
            <strong>{n.titulo}</strong>: {n.mensaje} <br />
            <small>{n.created_at}</small> {n.leido ? "(leído)" : "(no leído)"}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificacionesEmpleador;