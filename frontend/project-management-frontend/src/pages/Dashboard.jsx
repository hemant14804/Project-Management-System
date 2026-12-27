import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  FolderKanban,
  ListTodo,
  Plus,
  Sparkles,
  Users,
} from 'lucide-react';
import CreateProjectModal from '../components/CreateProjectModal.jsx';
import { Empty, Metric, ProjectRow, Skeleton } from '../components/ui.jsx';
import { api, getStoredUser, normalizeProjects } from '../lib/api.js';

export default function Dashboard() {
  const user = getStoredUser({});
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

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

  const completedCount = 0;
  const activeCount = projects.length;

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Good to see you, {user.fullName || user.username || 'there'}.</h1>
          <p>Here’s what’s happening across your workspace.</p>
        </div>

        <button
          type="button"
          className="primary"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus size={18} /> New project
        </button>
      </div>

      {error && <div className="error global">{error}</div>}

      <section className="metric-grid">
        <Metric icon={FolderKanban} label="Projects" value={activeCount} />
        <Metric icon={ListTodo} label="Active work" value="—" />
        <Metric icon={CheckCircle2} label="Completed" value={completedCount} />
        <Metric icon={Users} label="Team members" value="—" />
      </section>

      <section className="content-grid">
        <div className="panel">
          <div className="panel-head">
            <div>
              <h3>Your projects</h3>
              <p>Projects you have access to</p>
            </div>
            <Link to="/projects" className="text-link">
              View all
            </Link>
          </div>

          {loading ? (
            <Skeleton />
          ) : projects.length ? (
            <div className="project-list">
              {projects.slice(0, 6).map((project) => (
                <ProjectRow key={project._id} project={project} />
              ))}
            </div>
          ) : (
            <Empty
              icon={FolderKanban}
              title="No projects yet"
              text="Create your first project and start planning work."
              action={
                <button
                  type="button"
                  className="primary"
                  onClick={() => setShowCreateModal(true)}
                >
                  <Plus size={16} /> Create project
                </button>
              }
            />
          )}
        </div>

        <div className="panel welcome-panel">
          <div className="welcome-orb">
            <Sparkles size={24} />
          </div>
          <p className="eyebrow">PROJECT CAMP</p>
          <h3>Your team, in one place.</h3>
          <p>
            Keep projects, tasks and members aligned with clear ownership and
            simple workflows.
          </p>
          <div className="mini-flow">
            <span>Plan</span>
            <i>→</i>
            <span>Assign</span>
            <i>→</i>
            <span>Ship</span>
          </div>
        </div>
      </section>

      {showCreateModal && (
        <CreateProjectModal
          namePlaceholder="Website redesign"
          descriptionPlaceholder="What are you building?"
          onClose={() => setShowCreateModal(false)}
          onCreated={handleProjectCreated}
        />
      )}
    </>
  );
}
