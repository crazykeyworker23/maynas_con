import { useEffect, useState } from "react";
import { listarPostulantesConvocatoria } from "../../api/api";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Users, Eye, Briefcase, CheckCircle, XCircle } from "lucide-react";

export default function GestionCandidatos() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    // Aquí podrías obtener el id de la convocatoria activa o listar todas
    // Por simplicidad, se asume que hay una convocatoria activa con id 1
    listarPostulantesConvocatoria(1)
      .then(setCandidates)
      .catch((e) => setError(e.message || "Error al cargar candidatos"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Cargando...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!loading && candidates.length === 0) {
    return <div>No hay candidatos para esta convocatoria.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">Candidatos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {candidates.map((c) => (
          <Card key={c.id} className="shadow border-0">
            <CardHeader>
              <CardTitle>{c.applicant_email}</CardTitle>
            </CardHeader>
            <CardContent>
              <div>Estado: <Badge>{c.estado}</Badge></div>
              <div>Etapa: {c.etapa_actual}</div>
              <div>Fecha postulación: {c.fecha_postulacion}</div>
              {/* Puedes agregar más campos según la API */}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
