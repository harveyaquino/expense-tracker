import { useState } from 'react';

export const CATEGORIAS = [
  'Alimentación',
  'Transporte',
  'Tecnología',
  'Marketing',
  'Servicios',
  'Oficina',
  'Personal',
  'Educación',
  'Salud',
  'Entretenimiento',
  'Otros',
];

const CAT_ICONS = {
  'Alimentación': '🍽️',
  'Transporte': '🚗',
  'Tecnología': '💻',
  'Marketing': '📣',
  'Servicios': '⚙️',
  'Oficina': '🏢',
  'Personal': '👤',
  'Educación': '📚',
  'Salud': '🩺',
  'Entretenimiento': '🎬',
  'Otros': '📦',
};

const today = () => new Date().toISOString().slice(0, 10);

export { CAT_ICONS };

export default function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState({
    concepto: '',
    monto: '',
    categoria: '',
    fecha: today(),
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.concepto.trim()) e.concepto = 'Requerido';
    if (!form.monto || isNaN(form.monto) || parseFloat(form.monto) <= 0) e.monto = 'Monto inválido';
    if (!form.categoria) e.categoria = 'Selecciona una categoría';
    if (!form.fecha) e.fecha = 'Requerido';
    return e;
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onAdd({ ...form, monto: parseFloat(form.monto) });
    setForm({ concepto: '', monto: '', categoria: '', fecha: today() });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <div className="form-card">
      <div className="form-card-header">
        <h2 className="form-title">Registrar Gasto</h2>
        <p className="form-subtitle">Ingresa los detalles del nuevo gasto</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className={`field-group field-group--full ${errors.concepto ? 'field-group--error' : ''}`}>
            <label className="field-label">Concepto</label>
            <input
              className="field-input"
              type="text"
              placeholder="Ej: Suscripción Notion, Taxi al aeropuerto..."
              value={form.concepto}
              onChange={e => handleChange('concepto', e.target.value)}
            />
            {errors.concepto && <span className="field-error">{errors.concepto}</span>}
          </div>

          <div className={`field-group ${errors.monto ? 'field-group--error' : ''}`}>
            <label className="field-label">Monto (S/.)</label>
            <div className="input-prefix-wrap">
              <span className="input-prefix">S/.</span>
              <input
                className="field-input field-input--prefixed"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={form.monto}
                onChange={e => handleChange('monto', e.target.value)}
              />
            </div>
            {errors.monto && <span className="field-error">{errors.monto}</span>}
          </div>

          <div className={`field-group ${errors.fecha ? 'field-group--error' : ''}`}>
            <label className="field-label">Fecha</label>
            <input
              className="field-input"
              type="date"
              value={form.fecha}
              onChange={e => handleChange('fecha', e.target.value)}
            />
            {errors.fecha && <span className="field-error">{errors.fecha}</span>}
          </div>

          <div className={`field-group field-group--full ${errors.categoria ? 'field-group--error' : ''}`}>
            <label className="field-label">Categoría</label>
            <div className="cat-grid">
              {CATEGORIAS.map(cat => (
                <button
                  key={cat}
                  type="button"
                  className={`cat-chip ${form.categoria === cat ? 'cat-chip--selected' : ''}`}
                  onClick={() => handleChange('categoria', cat)}
                >
                  <span className="cat-icon">{CAT_ICONS[cat]}</span>
                  {cat}
                </button>
              ))}
            </div>
            {errors.categoria && <span className="field-error">{errors.categoria}</span>}
          </div>
        </div>

        <button type="submit" className={`submit-btn ${submitted ? 'submit-btn--success' : ''}`}>
          {submitted ? '✓ Gasto registrado' : '+ Agregar gasto'}
        </button>
      </form>
    </div>
  );
}
