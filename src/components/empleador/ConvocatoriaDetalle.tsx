import { useEffect, useState } from "react";
import { publicarConvocatoria, cambiarEtapaConvocatoria, subirDocumentoConvocatoria } from "../../api/api";
import { Button } from "../ui/button";

/**
 * Vista de detalle de una convocatoria, permite publicar, cambiar etapa y subir documentos
 */
const ConvocatoriaDetalle: React.FC<{ id: number }> = ({ id }) => {
  const [convocatoria, setConvocatoria] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [docFile, setDocFile] = useState<File | null>(null);
  const [docNombre, setDocNombre] = useState("");
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`/api/emp/convocatorias/${id}/`)
      .then(r => r.json())
      .then(setConvocatoria)
      .catch(() => setError("Error al cargar convocatoria"))
      .finally(() => setLoading(false));
  }, [id]);

  const handlePublicar = async () => {
    try {
      await publicarConvocatoria(id);
      setSuccess("Convocatoria publicada");
    } catch {
      setError("Error al publicar");
    }
  };

  const handleCambiarEtapa = async (etapa_id: number) => {
    try {
      await cambiarEtapaConvocatoria(id, etapa_id);
      setSuccess("Etapa cambiada");
    } catch {
      setError("Error al cambiar etapa");
    }
  };

  const handleSubirDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docFile || !docNombre) return;
    try {
      await subirDocumentoConvocatoria(id, docFile, docNombre);
      setSuccess("Documento subido");
    } catch {
      setError("Error al subir documento");
    }
  };

  if (loading) return <div>Cargando...</div>;
  if (error) return <div style={{color:'red'}}>{error}</div>;
  if (!convocatoria) return <div>No encontrada</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-2">{convocatoria.titulo}</h2>
      <p className="mb-2">{convocatoria.descripcion}</p>
      <div className="mb-2">Área: {convocatoria.area} | Modalidad: {convocatoria.modalidad}</div>
      <div className="mb-2">Contrato: {convocatoria.tipo_contrato} | Salario: {convocatoria.salario_min} - {convocatoria.salario_max}</div>
      <div className="mb-2">Estado: {convocatoria.estado}</div>
      <div className="mb-2">Requisitos:
        <ul className="list-disc ml-6">
          {convocatoria.requisitos?.map((r: any) => (
            <li key={r.id}>{r.descripcion} {r.obligatorio ? "(Obligatorio)" : ""}</li>
          ))}
        </ul>
      </div>
      <div className="mb-2">Documentos:
        <ul className="list-disc ml-6">
          {convocatoria.documentos?.map((d: any) => (
            <li key={d.id}><a href={d.archivo} target="_blank" rel="noopener noreferrer">{d.nombre}</a></li>
          ))}
        </ul>
      </div>
      <form onSubmit={handleSubirDoc} className="mb-4 flex gap-2 items-center">
        <input type="file" onChange={e => setDocFile(e.target.files?.[0] || null)} />
        <input type="text" placeholder="Nombre documento" value={docNombre} onChange={e => setDocNombre(e.target.value)} className="border rounded px-2 py-1" />
        <Button type="submit">Subir documento</Button>
      </form>
      <Button onClick={handlePublicar} className="mr-2">Publicar</Button>
      <Button onClick={() => handleCambiarEtapa(2)} variant="outline">Cambiar a etapa 2</Button>
      {success && <div className="text-green-600 mt-2">{success}</div>}
    </div>
  );
};

export default ConvocatoriaDetalle;