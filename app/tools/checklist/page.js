'use client';

import { useEffect, useState } from 'react';

const defaultTasks = [
  { id: 'niche', text: 'Define niche and customer profile', done: false },
  { id: 'name', text: 'Decide brand name and secure handles', done: false },
  { id: 'range', text: 'Plan first range (3?6 SKUs)', done: false },
  { id: 'suppliers', text: 'Source fabrics and suppliers', done: false },
  { id: 'samples', text: 'Create tech packs and order samples', done: false },
  { id: 'pricing', text: 'Set pricing and margins', done: false },
  { id: 'site', text: 'Set up store and email capture', done: false },
  { id: 'ops', text: 'Operations: company, accounting, shipping', done: false },
  { id: 'launch', text: 'Plan launch story and content', done: false },
];

export default function ChecklistPage() {
  const [tasks, setTasks] = useState(defaultTasks);
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('fbs-checklist') || 'null');
      if (saved && Array.isArray(saved)) setTasks(saved);
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem('fbs-checklist', JSON.stringify(tasks)); } catch {}
  }, [tasks]);

  function toggle(id) {
    setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function addTask() {
    if (!newTask.trim()) return;
    setTasks((ts) => [...ts, { id: `${Date.now()}`, text: newTask.trim(), done: false }]);
    setNewTask('');
  }

  function clearDone() {
    setTasks((ts) => ts.filter((t) => !t.done));
  }

  const progress = Math.round((tasks.filter((t) => t.done).length / tasks.length) * 100) || 0;

  return (
    <main>
      <section className="hero">
        <h1>Launch checklist</h1>
        <p>Stay organized and see your progress at a glance.</p>
      </section>

      <div className="section">
        <div className="row two">
          <div>
            <label>Add task</label>
            <input className="input" value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="e.g., book lifestyle shoot" />
          </div>
          <div style={{ display: 'flex', alignItems: 'end' }}>
            <button className="btn" onClick={addTask}>Add</button>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="small">Progress: {progress}%</div>
        <div style={{ height: 8 }} />
        <div style={{ display: 'grid', gap: 8 }}>
          {tasks.map((t) => (
            <label key={t.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span>
            </label>
          ))}
        </div>
        <div style={{ height: 12 }} />
        <button className="btn" onClick={clearDone}>Clear completed</button>
      </div>
    </main>
  );
}
