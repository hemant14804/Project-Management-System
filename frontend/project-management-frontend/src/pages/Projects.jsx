import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, MoreHorizontal, Plus, Search, Users } from 'lucide-react';
import CreateProjectModal from '../components/CreateProjectModal.jsx';
import { Empty, Skeleton } from '../components/ui.jsx';
import { api, normalizeProjects } from '../lib/api.js';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    try {
      const response = await api('/projects');
      setProjects(normalizeProjects(response));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleProjectCreated(project) {
    setProjects((prev) => [...prev, project]);
    setShowCreateModal(false);
  }

  const normalizedQuery = query.toLowerCase();
  const filteredProjects = projects.filter((project) =>
    project.name?.toLowerCase().includes(normalizedQuery)
  );

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>Projects</h1>
          <p>Organize your work into focused spaces.</p>
        </div>

        <button
          type="button"
          className="primary"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus size={18} /> New project
        </button>
      </div>

      <div className="toolbar">
        <div className="field-search">
          <Search size={16} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
          />
        </div>
        <span className="count">{projects.length} projects</span>
      </div>

      {error && <div className="error global">{error}</div>}

      {loading ? (
        <Skeleton />
      ) : (
        <div className="project-grid">
          {filteredProjects.map((project) => (
            <Link
              className="project-card"
              to={`/projects/${project._id}`}
              key={project._id}
            >
              <div className="card-top">
                <div className="project-logo large">
                  {project.name?.slice(0, 2).toUpperCase()}
                </div>
                <button
                  type="button"
                  onClick={(event) => event.preventDefault()}
                  className="icon-btn"
                  aria-label="Project options"
                >
                  <MoreHorizontal size={18} />
                </button>
              </div>

              <h3>{project.name}</h3>
              <p>{project.description || 'No description added yet.'}</p>

              <div className="card-bottom">
                <span className="role-pill">{project.role || 'member'}</span>
                <span>
                  <Users size={14} /> Team
                </span>
              </div>
            </Link>
          ))}

          {!filteredProjects.length && (
            <Empty
              icon={FolderKanban}
              title="Nothing found"
              text="Try a different search or create a new project."
            />
          )}
        </div>
      )}

      {showCreateModal && (
        <CreateProjectModal
          onClose={() => setShowCreateModal(false)}
          onCreated={handleProjectCreated}
        />
      )}
    </>
  );
}
