import React from "react";
import Sidebar from "../components/Sidebar";
import { getSubjects } from "../utils/localStorage";

function Analysis() {
  const subjects = getSubjects();
  const allTopics = subjects.flatMap((s) => s.topics || []);

  const weakTopics = allTopics.filter((t) => t.level === "weak");
  const averageTopics = allTopics.filter((t) => t.level === "average");
  const strongTopics = allTopics.filter((t) => t.level === "strong");

  const total = allTopics.length || 1;
  const weakPercent = ((weakTopics.length / total) * 100).toFixed(1);
  const avgPercent = ((averageTopics.length / total) * 100).toFixed(1);
  const strongPercent = ((strongTopics.length / total) * 100).toFixed(1);

  const subjectStats = subjects.map((subject) => {
    const topics = subject.topics || [];
    return {
      name: subject.name,
      total: topics.length,
      weak: topics.filter((t) => t.level === "weak").length,
      average: topics.filter((t) => t.level === "average").length,
      strong: topics.filter((t) => t.level === "strong").length,
    };
  });

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <h1>📊 Weakness Analysis</h1>

        <div className="analysis-overview">
          <h2>Overall Progress</h2>
          <div className="progress-bar-container">
            <div className="progress-bar">
              <div
                className="progress-segment weak"
                style={{ width: `${weakPercent}%` }}
              ></div>
              <div
                className="progress-segment average"
                style={{ width: `${avgPercent}%` }}
              ></div>
              <div
                className="progress-segment strong"
                style={{ width: `${strongPercent}%` }}
              ></div>
            </div>
          </div>
          <div className="progress-legend">
            <div className="legend-item">
              <span className="legend-color weak"></span>
              <span>
                Weak: {weakTopics.length} ({weakPercent}%)
              </span>
            </div>
            <div className="legend-item">
              <span className="legend-color average"></span>
              <span>
                Average: {averageTopics.length} ({avgPercent}%)
              </span>
            </div>
            <div className="legend-item">
              <span className="legend-color strong"></span>
              <span>
                Strong: {strongTopics.length} ({strongPercent}%)
              </span>
            </div>
          </div>
        </div>

        <div className="subject-breakdown">
          <h2>Subject-wise Breakdown</h2>
          {subjectStats.map((subject, idx) => (
            <div key={idx} className="subject-stat-card">
              <h3>{subject.name}</h3>
              <div className="stat-row">
                <span>Total Topics: {subject.total}</span>
              </div>
              <div className="mini-stats">
                <div className="mini-stat weak">Weak: {subject.weak}</div>
                <div className="mini-stat average">
                  Average: {subject.average}
                </div>
                <div className="mini-stat strong">Strong: {subject.strong}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="weak-topics-list">
          <h2>🎯 Focus Areas (Weak Topics)</h2>
          {weakTopics.length === 0 ? (
            <p className="no-data">Great job! No weak topics found.</p>
          ) : (
            weakTopics.map((topic, idx) => (
              <div key={idx} className="focus-item">
                <span>{topic.name}</span>
                <span className="badge weak">Needs Attention</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Analysis;
