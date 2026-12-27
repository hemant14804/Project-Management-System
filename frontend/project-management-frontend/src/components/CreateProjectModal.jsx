import React, { useState } from 'react';
import { api, getData } from '../lib/api.js';
import { Modal } from './ui.jsx';

export default function CreateProjectModal({
  onClose,
  onCreated,
  namePlaceholder = 'Product launch',
  descriptionPlaceholder = 'Short project description',
}) {
  const [form, setForm] = useState({ name: '', description: '' });
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      const response = await api('/projects', {
        method: 'POST',
        body: form,
      });
      onCreated(getData(response));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <Modal title="Create a project" onClose={onClose}>
      <form onSubmit={handleSubmit} className="modal-form">
        {error && <div className="error">{error}</div>}

        <label>
          Project name
          <input
            required
            autoFocus
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder={namePlaceholder}
          />
        </label>

        <label>
          Description
          <textarea
            rows="4"
            value={form.description}
            onChange={(event) =>
              setForm({ ...form, description: event.target.value })
            }
            placeholder={descriptionPlaceholder}
          />
        </label>

        <div className="modal-actions">
          <button type="button" className="secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="primary">
            Create project
          </button>
        </div>
      </form>
    </Modal>
  );
}
