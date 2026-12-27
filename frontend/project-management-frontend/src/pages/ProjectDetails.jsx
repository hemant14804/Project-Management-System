import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Clock3,
  ListTodo,
  Pencil,
  Plus,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import { Avatar, Empty, Metric, Modal } from '../components/ui.jsx';
import { api, getData } from '../lib/api.js';

const INITIAL_MEMBER_FORM = { email: '', role: 'MEMBER' };

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [members, setMembers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [error, setError] = useState('');
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [memberForm, setMemberForm] = useState(INITIAL_MEMBER_FORM);

  useEffect(() => {
    let cancelled = false;

    async function loadProjectDetails() {
      try {
        const [projectRes, membersRes] = await Promise.all([
          api(`/projects/${id}`),
          api(`/projects/${id}/members`),
        ]);

        if (cancelled) return;

        setProject(getData(projectRes));
        setMembers(getData(membersRes) || []);

        // Task routes may not be mounted on all backend versions yet
        try {
          const tasksRes = await api(`/tasks/${id}`);
          if (!cancelled) {
            setTasks(getData(tasksRes) || []);
          }
        } catch {
          // Ignore unavailable tasks endpoint
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      }
    }

    loadProjectDetails();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleAddMember(event) {
    event.preventDefault();
    setError('');

    try {
      await api(`/projects/${id}/members`, {
        method: 'POST',
        body: memberForm,
      });
      const membersRes = await api(`/projects/${id}/members`);
      setMembers(getData(membersRes) || []);
      setShowMemberModal(false);
      setMemberForm(INITIAL_MEMBER_FORM);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRemoveMember(userId) {
    if (!window.confirm('Remove this member?')) return;
    setError('');

    try {
      await api(`/projects/${id}/members/${userId}`, {
        method: 'DELETE',
      });
      setMembers((prev) => prev.filter((item) => item.user?._id !== userId));
    } catch (err) {
      setError(err.message);
    }
  }

  if (!project) {
    return (
      <div className="loading-page">
        {error ? <div className="error">{error}</div> : <div className="loader" />}
      </div>
    );
  }

  return (
    <>
      <div className="breadcrumb">
        <Link to="/projects">
          <ArrowLeft size={16} /> Projects
        </Link>
        <span>/</span>
        <span>{project.name}</span>
      </div>

      <div className="project-hero">
        <div>
          <div className="project-logo large">
            {project.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="hero-copy">
            <p className="eyebrow">PROJECT</p>
            <h1>{project.name}</h1>
            <p>{project.description || 'No description available.'}</p>
          </div>
        </div>

        <button type="button" className="secondary">
          <Pencil size={16} /> Edit
        </button>
      </div>

      {error && <div className="error global">{error}</div>}

      <div className="tabs">
        <button
          type="button"
          className={activeTab === 'overview' ? 'active' : ''}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          type="button"
          className={activeTab === 'tasks' ? 'active' : ''}
          onClick={() => setActiveTab('tasks')}
        >
          Tasks <span>{tasks.length}</span>
        </button>
        <button
          type="button"
          className={activeTab === 'members' ? 'active' : ''}
          onClick={() => setActiveTab('members')}
        >
          Members <span>{members.length}</span>
        </button>
        <button
          type="button"
          className={activeTab === 'notes' ? 'active' : ''}
          onClick={() => setActiveTab('notes')}
        >
          Notes
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="detail-grid">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3>Project pulse</h3>
                <p>High-level workspace status</p>
              </div>
            </div>
            <div className="pulse-grid">
              <Metric icon={ListTodo} label="Tasks" value={tasks.length || '—'} />
              <Metric icon={Users} label="Members" value={members.length} />
              <Metric
                icon={Clock3}
                label="Created"
                value={new Date(project.createdAt).toLocaleDateString()}
              />
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <div>
                <h3>About this project</h3>
                <p>
                  {project.description ||
                    'Add a description to help your team understand the goal.'}
                </p>
              </div>
            </div>
            <div className="created">
              <Avatar name={project.name} />
              <div>
                <small>Project owner</small>
                <strong>Workspace admin</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tasks' && (
        <div className="panel">
          <div className="panel-head">
            <div>
              <h3>Tasks</h3>
              <p>Work items for this project</p>
            </div>
            <button type="button" className="primary" disabled>
              <Plus size={16} /> New task
            </button>
          </div>

          {tasks.length ? (
            <div className="task-list">
              {tasks.map((task) => (
                <div className="task-row" key={task._id}>
                  <div className={`status-dot ${task.status}`} />
                  <div>
                    <strong>{task.title}</strong>
                    <span>{task.description || 'No description'}</span>
                  </div>
                  <span className="status-pill">{task.status}</span>
                </div>
              ))}
            </div>
          ) : (
            <Empty
              icon={ListTodo}
              title="No tasks yet"
              text="Task creation will appear here once the task routes are enabled on the backend."
            />
          )}
        </div>
      )}

      {activeTab === 'members' && (
        <div className="panel">
          <div className="panel-head">
            <div>
              <h3>Team members</h3>
              <p>People collaborating on this project</p>
            </div>
            <button
              type="button"
              className="primary"
              onClick={() => setShowMemberModal(true)}
            >
              <UserPlus size={16} /> Add member
            </button>
          </div>

          <div className="member-list">
            {members.map((member) => (
              <div className="member-row" key={member.user?._id}>
                <Avatar
                  name={member.user?.fullName || member.user?.username || 'User'}
                />
                <div className="member-info">
                  <strong>
                    {member.user?.fullName || member.user?.username}
                  </strong>
                  <span>@{member.user?.username}</span>
                </div>
                <span className="role-pill">{member.role}</span>
                <button
                  type="button"
                  className="icon-btn danger"
                  onClick={() => handleRemoveMember(member.user?._id)}
                  aria-label="Remove member"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            {!members.length && (
              <Empty
                icon={Users}
                title="No members"
                text="Add teammates by their registered email address."
              />
            )}
          </div>
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="panel">
          <Empty
            icon={Pencil}
            title="Project notes"
            text="The backend defines notes in the product requirements; note routes are not mounted in the uploaded API yet."
          />
        </div>
      )}

      {showMemberModal && (
        <Modal
          title="Add team member"
          onClose={() => setShowMemberModal(false)}
        >
          <form onSubmit={handleAddMember} className="modal-form">
            <label>
              Email address
              <input
                type="email"
                required
                autoFocus
                value={memberForm.email}
                onChange={(event) =>
                  setMemberForm({ ...memberForm, email: event.target.value })
                }
                placeholder="teammate@example.com"
              />
            </label>

            <label>
              Project role
              <select
                value={memberForm.role}
                onChange={(event) =>
                  setMemberForm({ ...memberForm, role: event.target.value })
                }
              >
                <option value="MEMBER">Member</option>
                <option value="project-admin">Project Admin</option>
                <option value="admin">Admin</option>
              </select>
            </label>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary"
                onClick={() => setShowMemberModal(false)}
              >
                Cancel
              </button>
              <button type="submit" className="primary">
                Add member
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
