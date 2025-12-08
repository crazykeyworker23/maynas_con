import React, { useState } from "react";
import { crearConvocatoria } from "../../api/api";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";

/**
 * Formulario para crear una nueva convocatoria
 */
const CrearConvocatoriaModal: React.FC<{ open: boolean; onClose: () => void; onSuccess?: () => void }> = ({ open, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    area: "",
    modalidad: "",
    tipo_contrato: "",
    salario_min: "",
    salario_max: "",
    fecha_fin_postulacion: "",
    requisitos: [
      { descripcion: "", obligatorio: false },
    ],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<any>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Manejo de requisitos dinámicos
  const handleRequisitoChange = (idx: number, field: string, value: any) => {
    setForm((prev) => ({
      ...prev,
      requisitos: prev.requisitos.map((r, i) => i === idx ? { ...r, [field]: value } : r)
    }));
  };
  const addRequisito = () => {
    setForm((prev) => ({
      ...prev,
      requisitos: [...prev.requisitos, { descripcion: "", obligatorio: false }]
    }));
  };
  const removeRequisito = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      requisitos: prev.requisitos.filter((_, i) => i !== idx)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      // Normalizar datos antes de enviar y limpiar campos vacíos/nulos
      const rawPayload = {
        ...form,
        salario_min: Number(form.salario_min),
        salario_max: Number(form.salario_max),
        fecha_fin_postulacion: form.fecha_fin_postulacion
          ? new Date(form.fecha_fin_postulacion).toISOString()
          : undefined,
        requisitos: form.requisitos
          .filter(r => r.descripcion && r.descripcion.trim() !== "")
          .map(r => ({
            descripcion: r.descripcion,
            obligatorio: !!r.obligatorio
          }))
      };
      // Eliminar campos vacíos o undefined
      const payload = Object.fromEntries(
        Object.entries(rawPayload).filter(([_, v]) => v !== undefined && v !== "")
      );
      console.log("Payload enviado a crearConvocatoria:", JSON.stringify(payload, null, 2));
      const data = await crearConvocatoria(payload);
      setSuccess(data);
      if (onSuccess) onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "Error al crear convocatoria");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg w-full">
        <DialogHeader>
          <DialogTitle>Crear Convocatoria</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="titulo" placeholder="Título" value={form.titulo} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          <textarea name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          <input name="area" placeholder="Área" value={form.area} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          <input name="modalidad" placeholder="Modalidad" value={form.modalidad} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          <input name="tipo_contrato" placeholder="Tipo de Contrato" value={form.tipo_contrato} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          <input name="salario_min" placeholder="Salario Mínimo" value={form.salario_min} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          <input name="salario_max" placeholder="Salario Máximo" value={form.salario_max} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          <input name="fecha_fin_postulacion" type="datetime-local" placeholder="Fecha Fin Postulación" value={form.fecha_fin_postulacion} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          <div>
            <label className="block font-semibold mb-1">Requisitos</label>
            {form.requisitos.map((r, idx) => (
              <div key={idx} className="flex gap-2 mb-2 items-center">
                <input
                  type="text"
                  placeholder="Descripción"
                  value={r.descripcion}
                  onChange={e => handleRequisitoChange(idx, "descripcion", e.target.value)}
                  className="border rounded px-2 py-1 flex-1"
                  required
                />
                <label className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={r.obligatorio}
                    onChange={e => handleRequisitoChange(idx, "obligatorio", e.target.checked)}
                  /> Obligatorio
                </label>
                {form.requisitos.length > 1 && (
                  <button type="button" onClick={() => removeRequisito(idx)} className="text-red-500">✕</button>
                )}
              </div>
            ))}
            <button type="button" onClick={addRequisito} className="text-blue-600 text-sm">+ Añadir requisito</button>
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          {success && <div className="text-green-600 text-sm">¡Convocatoria creada!</div>}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>Cancelar</Button>
            <Button type="submit" disabled={loading}>Crear</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CrearConvocatoriaModal;