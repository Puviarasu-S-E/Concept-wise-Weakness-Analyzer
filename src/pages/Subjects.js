import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { getSubjectsAPI, addSubjectAPI, deleteSubjectAPI, updateSubjectAPI, addTopicAPI, updateTopicAPI, deleteTopicAPI } from '../utils/api';

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState('');
  const [topicInputs, setTopicInputs] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');
  const [editingTopic, setEditingTopic] = useState(null);
  const [editingSubject, setEditingSubject] = useState(null);
  const [editSubjectName, setEditSubjectName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchSubjects(); }, []);

  const fetchSubjects = async () => {
    try {
      const data = await getSubjectsAPI();
      setSubjects(Array.isArray(data) ? data : []);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const addSubject = async () => {
    if (!newSubject.trim()) return;
    try {
      const data = await addSubjectAPI(newSubject);
      setSubjects([...subjects, data]);
      setNewSubject('');
    } catch (err) { console.error(err); }
  };

  const startEditSubject = (subject) => {
    setEditingSubject(subject.id);
    setEditSubjectName(subject.name);
  };

  const saveEditSubject = async (id) => {
    if (!editSubjectName.trim()) return;
    try {
      await updateSubjectAPI(id, editSubjectName);
      setSubjects(subjects.map(s => s.id === id ? { ...s, name: editSubjectName } : s));
      setEditingSubject(null);
    } catch (err) { console.error(err); }
  };

  const deleteSubject = async (id) => {
    if (!window.confirm('Delete this subject and all its topics?')) return;
    try {
      await deleteSubjectAPI(id);
      setSubjects(subjects.filter(s => s.id !== id));
    } catch (err) { console.error(err); }
  };

  const addTopic = async (subjectId) => {
    const input = topicInputs[subjectId];
    if (!input?.name?.trim() || !input?.level) return;
    try {
      const data = await addTopicAPI(subjectId, input.name, input.level);
      setSubjects(subjects.map(s =>
        s.id === subjectId ? { ...s, topics: [...(s.topics || []), data] } : s
      ));
      setTopicInputs({ ...topicInputs, [subjectId]: { name: '', level: '' } });
    } catch (err) { console.error(err); }
  };

  const updateTopicLevel = async (subjectId, topicId, newLevel) => {
    try {
      await updateTopicAPI(topicId, newLevel);
      setSubjects(subjects.map(s =>
        s.id === subjectId
          ? { ...s, topics: s.topics.map(t => t.id === topicId ? { ...t, level: newLevel } : t) }
          : s
      ));
      setEditingTopic(null);
    } catch (err) { console.error(err); }
  };

  const deleteTopic = async (subjectId, topicId) => {
    try {
      await deleteTopicAPI(topicId);
      setSubjects(subjects.map(s =>
        s.id === subjectId ? { ...s, topics: s.topics.filter(t => t.id !== topicId) } : s
      ));
    } catch (err) { console.error(err); }
  };

  const updateTopicInput = (subjectId, field, value) => {
    setTopicInputs({ ...topicInputs, [subjectId]: { ...(topicInputs[subjectId] || {}), [field]: value } });
  };

  const filteredSubjects = subjects.map(subject => ({
    ...subject,
    topics: (subject.topics || []).filter(topic => {
      const matchesSearch = topic.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterLevel === 'all' || topic.level === filterLevel;
      return matchesSearch && matchesFilter;
    })
  })).filter(subject => searchTerm === '' || subject.topics.length > 0);

  if (loading) return <div className="dashboard-container"><Sidebar /><div className="main-content"><p>Loading...</p></div></div>;

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <h1>📚 Subjects & Topics</h1>

        <div className="subject-form">
          <input type="text" placeholder="Enter subject name" value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addSubject()} />
          <button className="btn btn-success" onClick={addSubject}>➕ Add Subject</button>
        </div>

        <div className="filter-section">
          <input type="text" placeholder="🔍 Search topics..." value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} className="search-input" />
          <select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)} className="filter-select">
            <option value="all">All Levels</option>
            <option value="weak">Weak Only</option>
            <option value="average">Average Only</option>
            <option value="strong">Strong Only</option>
          </select>
        </div>

        <div className="subjects-list">
          {filteredSubjects.length === 0 ? (
            <p className="no-data">No subjects found. Add your first subject above!</p>
          ) : (
            filteredSubjects.map(subject => (
              <div key={subject.id} className="subject-item">
                <div className="subject-header">
                  {editingSubject === subject.id ? (
                    <div className="edit-subject-form">
                      <input type="text" value={editSubjectName}
                        onChange={(e) => setEditSubjectName(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && saveEditSubject(subject.id)}
                        className="edit-subject-input" />
                      <button className="btn btn-success" onClick={() => saveEditSubject(subject.id)}>✅ Save</button>
                      <button className="btn btn-danger" onClick={() => setEditingSubject(null)}>❌ Cancel</button>
                    </div>
                  ) : (
                    <h3>📖 {subject.name}</h3>
                  )}
                  <div className="subject-actions">
                    {editingSubject !== subject.id && (
                      <button className="btn-icon" onClick={() => startEditSubject(subject)}>✏️</button>
                    )}
                    <button className="btn btn-danger" onClick={() => deleteSubject(subject.id)}>🗑️ Delete</button>
                  </div>
                </div>

                <div className="topics-list">
                  {subject.topics.map(topic => (
                    <div key={topic.id} className={`topic-item ${topic.level}`}>
                      <span>{topic.name} - {topic.level}</span>
                      <div className="topic-actions">
                        {editingTopic === topic.id ? (
                          <select value={topic.level}
                            onChange={(e) => updateTopicLevel(subject.id, topic.id, e.target.value)}
                            className="edit-select">
                            <option value="weak">Weak</option>
                            <option value="average">Average</option>
                            <option value="strong">Strong</option>
                          </select>
                        ) : (
                          <button className="btn-icon" onClick={() => setEditingTopic(topic.id)}>✏️</button>
                        )}
                        <button className="btn btn-danger" onClick={() => deleteTopic(subject.id, topic.id)}>🗑️</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="topic-form">
                  <input type="text" placeholder="Topic name"
                    value={topicInputs[subject.id]?.name || ''}
                    onChange={(e) => updateTopicInput(subject.id, 'name', e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTopic(subject.id)} />
                  <select value={topicInputs[subject.id]?.level || ''}
                    onChange={(e) => updateTopicInput(subject.id, 'level', e.target.value)}>
                    <option value="">Select Level</option>
                    <option value="weak">Weak</option>
                    <option value="average">Average</option>
                    <option value="strong">Strong</option>
                  </select>
                  <button className="btn btn-success" onClick={() => addTopic(subject.id)}>➕ Add Topic</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Subjects;
