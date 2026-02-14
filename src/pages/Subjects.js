import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { getSubjects, saveSubjects } from '../utils/localStorage';

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState('');
  const [topicInputs, setTopicInputs] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');
  const [editingTopic, setEditingTopic] = useState(null);

  useEffect(() => {
    setSubjects(getSubjects());
  }, []);

  const addSubject = () => {
    if (!newSubject.trim()) return;
    const updated = [...subjects, { id: Date.now(), name: newSubject, topics: [] }];
    setSubjects(updated);
    saveSubjects(updated);
    setNewSubject('');
  };

  const deleteSubject = (id) => {
    if (!window.confirm('Delete this subject and all its topics?')) return;
    const updated = subjects.filter(s => s.id !== id);
    setSubjects(updated);
    saveSubjects(updated);
  };

  const addTopic = (subjectId) => {
    const input = topicInputs[subjectId];
    if (!input?.name?.trim() || !input?.level) return;

    const updated = subjects.map(s => 
      s.id === subjectId 
        ? { ...s, topics: [...(s.topics || []), { id: Date.now(), name: input.name, level: input.level }] }
        : s
    );
    setSubjects(updated);
    saveSubjects(updated);
    setTopicInputs({ ...topicInputs, [subjectId]: { name: '', level: '' } });
  };

  const deleteTopic = (subjectId, topicId) => {
    const updated = subjects.map(s => 
      s.id === subjectId 
        ? { ...s, topics: s.topics.filter(t => t.id !== topicId) }
        : s
    );
    setSubjects(updated);
    saveSubjects(updated);
  };

  const updateTopicLevel = (subjectId, topicId, newLevel) => {
    const updated = subjects.map(s => 
      s.id === subjectId 
        ? { ...s, topics: s.topics.map(t => t.id === topicId ? { ...t, level: newLevel } : t) }
        : s
    );
    setSubjects(updated);
    saveSubjects(updated);
    setEditingTopic(null);
  };

  const updateTopicInput = (subjectId, field, value) => {
    setTopicInputs({
      ...topicInputs,
      [subjectId]: { ...(topicInputs[subjectId] || {}), [field]: value }
    });
  };

  const filteredSubjects = subjects.map(subject => ({
    ...subject,
    topics: (subject.topics || []).filter(topic => {
      const matchesSearch = topic.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterLevel === 'all' || topic.level === filterLevel;
      return matchesSearch && matchesFilter;
    })
  })).filter(subject => searchTerm === '' || subject.topics.length > 0);

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <h1>📚 Subjects & Topics</h1>
        
        <div className="subject-form">
          <input 
            type="text" 
            placeholder="Enter subject name" 
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addSubject()}
          />
          <button className="btn btn-success" onClick={addSubject}>➕ Add Subject</button>
        </div>

        <div className="filter-section">
          <input 
            type="text" 
            placeholder="🔍 Search topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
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
                  <h3>📖 {subject.name}</h3>
                  <button className="btn btn-danger" onClick={() => deleteSubject(subject.id)}>🗑️ Delete</button>
                </div>

                <div className="topics-list">
                  {subject.topics.map(topic => (
                    <div key={topic.id} className={`topic-item ${topic.level}`}>
                      <span>{topic.name} - {topic.level}</span>
                      <div className="topic-actions">
                        {editingTopic === topic.id ? (
                          <select 
                            value={topic.level} 
                            onChange={(e) => updateTopicLevel(subject.id, topic.id, e.target.value)}
                            className="edit-select"
                          >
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
                  <input 
                    type="text" 
                    placeholder="Topic name"
                    value={topicInputs[subject.id]?.name || ''}
                    onChange={(e) => updateTopicInput(subject.id, 'name', e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTopic(subject.id)}
                  />
                  <select 
                    value={topicInputs[subject.id]?.level || ''}
                    onChange={(e) => updateTopicInput(subject.id, 'level', e.target.value)}
                  >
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
