import { useState } from "react";
import { useWorkspace } from "../context/WorkspaceContext";
import useAuth from "../context/useAuth";

export default function Teams() {
  const { workspace, updateWorkspace } = useWorkspace();
  const { currentUser } = useAuth();
  const [inviteEmail, setInviteEmail] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const inviteMember = async (event) => {
    event.preventDefault();
    const email = inviteEmail.trim().toLowerCase();
    if (!email || workspace.members.some((member) => member.email.toLowerCase() === email)) {
      setError("Enter a new email address that is not already in this workspace.");
      return;
    }
    const name = email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
    const member = { id: email, name, email, role: "member", avatar: name.slice(0, 1) };
    try {
      await updateWorkspace((current) => ({ ...current, members: [...current.members, member] }));
      setInviteEmail("");
      setError("");
      setNotice(`${email} has been added as a member.`);
    } catch {
      setError("The invite could not be saved. Please try again.");
    }
  };

  const updateRole = async (memberId, role) => {
    setError("");
    setNotice("");
    try {
      await updateWorkspace((current) => ({
        ...current,
        members: current.members.map((member) => member.id === memberId ? { ...member, role } : member),
      }));
      setNotice("Team role updated.");
    } catch {
      setError("The role could not be saved. Please try again.");
    }
  };

  return (
    <div className="page-wrap">
      <div className="page-heading"><div><p className="eyebrow">WORKSPACE SETTINGS</p><h1>Team</h1><p className="muted">Manage the people and permissions in your workspace.</p></div><span className="member-total"><strong>{workspace.members.length}</strong> people</span></div>
      <section className="panel team-panel">
        <div className="section-heading"><div><h2>People</h2><p>Admins can invite people and manage access.</p></div><span className="live-pill"><i /> Workspace active</span></div>
        <form className="invite-form" onSubmit={inviteMember}><label className="search-box"><span>✉</span><input type="email" value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} placeholder="Add someone by email" aria-label="Invite by email" required /></label><button className="button button-primary" type="submit">Add to workspace</button></form>
        {error && <p className="form-error" role="alert">{error}</p>}
        {notice && <p className="form-success" role="status">{notice}</p>}
        <div className="member-table">
          <div className="member-row member-table-head"><span>NAME</span><span>ROLE</span><span>STATUS</span><span>JOINED</span></div>
          {workspace.members.map((member) => (
            <div className="member-row" key={member.id}>
              <div className="member-identity"><span className="avatar">{member.avatar || member.name.slice(0, 1)}</span><span><strong>{member.name}{member.id === currentUser.id && <em>You</em>}</strong><small>{member.email}</small></span></div>
              <div>
                {member.id === currentUser.id ? <span className={`role-pill role-${member.role}`}>{member.role}</span> : (
                  <select className="role-select" aria-label={`Role for ${member.name}`} value={member.role} onChange={(event) => updateRole(member.id, event.target.value)}>
                    <option value="member">Member</option><option value="viewer">Viewer</option><option value="admin">Admin</option>
                  </select>
                )}
              </div>
              <span className="member-status"><i /> Active</span><span className="member-date">Dec 2026</span>
            </div>
          ))}
        </div>
      </section>
      <div className="roles-grid">
        <article className="role-card"><span className="role-icon role-admin">✦</span><div><strong>Admin</strong><p>Full control over workspace, boards, members, and settings.</p></div></article>
        <article className="role-card"><span className="role-icon role-member">◈</span><div><strong>Member</strong><p>Can create and update boards, tasks, and comments.</p></div></article>
        <article className="role-card"><span className="role-icon role-viewer">◉</span><div><strong>Viewer</strong><p>Can browse boards and task details without making changes.</p></div></article>
      </div>
    </div>
  );
}
