import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  createProject, updateProject, deleteProject, getProjects,
  createQualification, updateQualification, deleteQualification, getQualifications,
  getContacts, updateContact, deleteContact,
  getUsers, deleteUser,
} from "../services/api";

const emptyProject = { title: "", description: "", technologies: "", link: "", repository: "", imageUrl: "" };
const emptyEducation = { institution: "", qualification: "", fieldOfStudy: "", startDate: "", endDate: "", description: "" };

function currentUser() {
  try { return JSON.parse(sessionStorage.getItem("user")) || null; }
  catch { return null; }
}

export default function Admin() {
  const user = currentUser();
  const [projects, setProjects] = useState([]);
  const [education, setEducation] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [users, setUsers] = useState([]);
  const [projectForm, setProjectForm] = useState(emptyProject);
  const [educationForm, setEducationForm] = useState(emptyEducation);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function reload() {
    try {
      const [projectResult, educationResult, contactResult, userResult] = await Promise.all([
        getProjects(), getQualifications(), getContacts(), getUsers(),
      ]);
      setProjects(projectResult.data);
      setEducation(educationResult.data);
      setContacts(contactResult.data);
      setUsers(userResult.data);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Could not load the administrator data.");
    }
  }

  useEffect(() => {
    if (user?.role === "Admin") reload();
  }, []);

  function startEditProject(item) {
    setEditing({ kind: "project", id: item._id });
    setProjectForm({ ...emptyProject, ...item, technologies: (item.technologies || []).join(", ") });
    document.getElementById("manage-projects")?.scrollIntoView({ behavior: "smooth" });
  }

  function startEditEducation(item) {
    setEditing({ kind: "education", id: item._id });
    setEducationForm({ ...emptyEducation, ...item });
    document.getElementById("manage-education")?.scrollIntoView({ behavior: "smooth" });
  }

  async function submitProject(event) {
    event.preventDefault();
    const payload = {
      ...projectForm,
      technologies: projectForm.technologies.split(",").map((value) => value.trim()).filter(Boolean),
    };
    try {
      if (editing?.kind === "project") await updateProject(editing.id, payload);
      else await createProject(payload);
      setProjectForm(emptyProject);
      setEditing(null);
      setNotice("Project saved.");
      await reload();
    } catch (requestError) { setError(requestError.response?.data?.error || "Could not save the project."); }
  }

  async function submitEducation(event) {
    event.preventDefault();
    try {
      if (editing?.kind === "education") await updateQualification(editing.id, educationForm);
      else await createQualification(educationForm);
      setEducationForm(emptyEducation);
      setEditing(null);
      setNotice("Education record saved.");
      await reload();
    } catch (requestError) { setError(requestError.response?.data?.error || "Could not save education."); }
  }

  async function removeItem(kind, id) {
    if (!window.confirm("Delete this item?")) return;
    try {
      if (kind === "project") await deleteProject(id);
      else await deleteQualification(id);
      setNotice("Item deleted.");
      await reload();
    } catch (requestError) { setError(requestError.response?.data?.error || "Could not delete the item."); }
  }

  async function toggleContact(contact) {
    try {
      await updateContact(contact._id, { status: contact.status === "read" ? "new" : "read" });
      await reload();
    } catch (requestError) { setError(requestError.response?.data?.error || "Could not update the message."); }
  }

  async function removeContact(id) {
    if (!window.confirm("Delete this contact message?")) return;
    try { await deleteContact(id); await reload(); }
    catch (requestError) { setError(requestError.response?.data?.error || "Could not delete the message."); }
  }

  async function removeUser(userAccount) {
    if (!window.confirm(`Remove the account for ${userAccount.email}?`)) return;
    try {
      await deleteUser(userAccount._id);
      setNotice(`Removed ${userAccount.email}.`);
      await reload();
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Could not remove that account.");
    }
  }

  function cancelEdit() {
    setEditing(null);
    setProjectForm(emptyProject);
    setEducationForm(emptyEducation);
  }

  if (!user) return <section className="section"><h1>Sign in to continue</h1><p><Link to="/login">Go to login</Link></p></section>;
  if (user.role !== "Admin") return <section className="section"><h1>Administrator access only</h1><p>This account can view the portfolio but cannot change it.</p></section>;

  return (
    <section className="section admin-dashboard">
      <div className="gutter-heading"><span className="gutter-heading__num">07</span><h1 className="gutter-heading__title">Portfolio Admin</h1></div>
      <p className="comment-line">Manage the projects and education shown on your portfolio.</p>
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      {error && <p className="admin-error" role="alert">{error}</p>}

      <section className="admin-section" id="manage-projects">
        <h2>Projects</h2>
        <form className="admin-form" onSubmit={submitProject}>
          <h3>{editing?.kind === "project" ? "Edit project" : "Add project"}</h3>
          <div className="admin-form-grid">
            <div className="form-field"><label htmlFor="project-title">Title</label><input id="project-title" onChange={(event) => setProjectForm({ ...projectForm, title: event.target.value })} required value={projectForm.title} /></div>
            <div className="form-field"><label htmlFor="project-tech">Technologies (comma separated)</label><input id="project-tech" onChange={(event) => setProjectForm({ ...projectForm, technologies: event.target.value })} value={projectForm.technologies} /></div>
            <div className="form-field"><label htmlFor="project-link">Live project URL</label><input id="project-link" onChange={(event) => setProjectForm({ ...projectForm, link: event.target.value })} type="url" value={projectForm.link} /></div>
            <div className="form-field"><label htmlFor="project-repo">Repository URL</label><input id="project-repo" onChange={(event) => setProjectForm({ ...projectForm, repository: event.target.value })} type="url" value={projectForm.repository} /></div>
            <div className="form-field admin-wide"><label htmlFor="project-image">Image URL</label><input id="project-image" onChange={(event) => setProjectForm({ ...projectForm, imageUrl: event.target.value })} type="url" value={projectForm.imageUrl} /></div>
            <div className="form-field admin-wide"><label htmlFor="project-description">Description</label><textarea id="project-description" onChange={(event) => setProjectForm({ ...projectForm, description: event.target.value })} required rows="4" value={projectForm.description} /></div>
          </div>
          <div className="admin-actions"><button className="btn" type="submit">{editing?.kind === "project" ? "Save changes" : "Add project"}</button>{editing?.kind === "project" && <button className="btn btn--ghost" onClick={cancelEdit} type="button">Cancel</button>}</div>
        </form>
        <div className="admin-list">{projects.map((item) => <article className="admin-row" key={item._id}><div><strong>{item.title}</strong><p>{item.description}</p></div><div className="admin-actions"><button className="btn btn--ghost" onClick={() => startEditProject(item)} type="button">Edit</button><button className="btn btn--ghost" onClick={() => removeItem("project", item._id)} type="button">Delete</button></div></article>)}{!projects.length && <p className="empty-admin">No database projects yet.</p>}</div>
      </section>

      <section className="admin-section" id="manage-education">
        <h2>Education</h2>
        <form className="admin-form" onSubmit={submitEducation}>
          <h3>{editing?.kind === "education" ? "Edit education" : "Add education"}</h3>
          <div className="admin-form-grid">
            <div className="form-field"><label htmlFor="edu-institution">Institution</label><input id="edu-institution" onChange={(event) => setEducationForm({ ...educationForm, institution: event.target.value })} required value={educationForm.institution} /></div>
            <div className="form-field"><label htmlFor="edu-qualification">Qualification</label><input id="edu-qualification" onChange={(event) => setEducationForm({ ...educationForm, qualification: event.target.value })} required value={educationForm.qualification} /></div>
            <div className="form-field"><label htmlFor="edu-field">Field of study</label><input id="edu-field" onChange={(event) => setEducationForm({ ...educationForm, fieldOfStudy: event.target.value })} value={educationForm.fieldOfStudy} /></div>
            <div className="form-field"><label htmlFor="edu-start">Start</label><input id="edu-start" onChange={(event) => setEducationForm({ ...educationForm, startDate: event.target.value })} value={educationForm.startDate} /></div>
            <div className="form-field"><label htmlFor="edu-end">End</label><input id="edu-end" onChange={(event) => setEducationForm({ ...educationForm, endDate: event.target.value })} value={educationForm.endDate} /></div>
            <div className="form-field admin-wide"><label htmlFor="edu-description">Description</label><textarea id="edu-description" onChange={(event) => setEducationForm({ ...educationForm, description: event.target.value })} rows="3" value={educationForm.description} /></div>
          </div>
          <div className="admin-actions"><button className="btn" type="submit">{editing?.kind === "education" ? "Save changes" : "Add education"}</button>{editing?.kind === "education" && <button className="btn btn--ghost" onClick={cancelEdit} type="button">Cancel</button>}</div>
        </form>
        <div className="admin-list">{education.map((item) => <article className="admin-row" key={item._id}><div><strong>{item.qualification}</strong><p>{item.institution}{item.fieldOfStudy ? ` · ${item.fieldOfStudy}` : ""}</p></div><div className="admin-actions"><button className="btn btn--ghost" onClick={() => startEditEducation(item)} type="button">Edit</button><button className="btn btn--ghost" onClick={() => removeItem("education", item._id)} type="button">Delete</button></div></article>)}{!education.length && <p className="empty-admin">No database education records yet.</p>}</div>
      </section>

      <section className="admin-section">
        <h2>Contact messages</h2>
        <div className="admin-list">{contacts.map((contact) => <article className="admin-row" key={contact._id}><div><span className="message-status">{contact.status}</span><strong>{contact.subject}</strong><p>{contact.name} · {contact.email}{contact.phone ? ` · ${contact.phone}` : ""}</p><p>{contact.message}</p></div><div className="admin-actions"><button className="btn btn--ghost" onClick={() => toggleContact(contact)} type="button">Mark {contact.status === "read" ? "new" : "read"}</button><button className="btn btn--ghost" onClick={() => removeContact(contact._id)} type="button">Delete</button></div></article>)}{!contacts.length && <p className="empty-admin">No contact messages yet.</p>}</div>
      </section>

      <section className="admin-section">
        <h2>Registered users</h2>
        <p className="comment-line">Accounts registered on this site</p>
        <div className="admin-list">{users.map((userAccount) => <article className="admin-row" key={userAccount._id}>
          <div><span className="message-status">{userAccount.role || "User"}</span><strong>{userAccount.name}</strong><p>{userAccount.email}</p></div>
          <div className="admin-actions"><button className="btn btn--ghost" onClick={() => removeUser(userAccount)} type="button">Remove account</button></div>
        </article>)}{!users.length && <p className="empty-admin">No registered users yet.</p>}</div>
      </section>
    </section>
  );
}
