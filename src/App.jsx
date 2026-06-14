import React, { useState, useRef, useEffect } from "react";

// ==========================================
// AUDIO SYNTHESIS ENGINE 
// ==========================================
const playSound = (type, isMuted) => {
  if (isMuted) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    if (type === "click") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1000, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.05);
      
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } else if (type === "alarm") {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; 
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + index * 0.08);
        
        gain.gain.setValueAtTime(0.5, now + index * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.5);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + index * 0.08);
        osc.stop(now + index * 0.08 + 0.5);
      });
    }
  } catch (e) {
    console.warn("Audio Context playback failed", e);
  }
};

export default function App() {
  // ==========================================
  // APP STATES & HYDRATION
  // ==========================================
  const [activeTab, setActiveTab] = useState("Customizer");
  const [currentTheme, setCurrentTheme] = useState("Midnight Gold");
  const [currentPattern, setCurrentPattern] = useState("Cozy Doodles");
  const [isMuted, setIsMuted] = useState(false);
  const [isLightMode, setIsLightMode] = useState(true); 

  // Global Task Inventories
  const [tasks, setTasks] = useState([
    { id: 1, text: "Finalize interactive virtual tour architecture", priority: "High", completed: false, dateKey: null },
    { id: 2, text: "Review cinematic lighting briefs with team", priority: "Medium", completed: false, dateKey: null },
  ]);
  const [taskInput, setTaskInput] = useState("");
  const [taskPriority, setTaskPriority] = useState("Medium");
  const idRef = useRef(2000);

  // Advanced Calendar States (2026 - 2030 Range)
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(5); 
  const [selectedDateKey, setSelectedDateKey] = useState(null);
  const [calendarTaskInput, setCalendarTaskInput] = useState("");

  // POMODORO TIMER ENGINE
  const [pomodoroTime, setPomodoroTime] = useState(1500); 
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerMode, setTimerMode] = useState("Work");
  const [isEditingTimer, setIsEditingTimer] = useState(false);
  const [inputMinutes, setInputMinutes] = useState("25");
  const [inputSeconds, setInputSeconds] = useState("00");
  const timerIntervalRef = useRef(null);

  // Creative Notes States
  const [notes, setNotes] = useState([
    { id: 1, title: "Moodboard Concepts", content: "Focus on deeply saturated burgundy textiles, sharp gold contrast borders, and velvet backdrops." }
  ]);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [searchNoteQuery, setSearchNoteQuery] = useState("");
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editingContent, setEditingContent] = useState("");

  // System Local Storage Syncing
  useEffect(() => {
    try {
      const storedTasks = localStorage.getItem("aura_v3_tasks");
      const storedNotes = localStorage.getItem("aura_v3_notes");
      const storedTheme = localStorage.getItem("aura_v3_theme");
      const storedPattern = localStorage.getItem("aura_v3_pattern");
      const storedMute = localStorage.getItem("aura_v3_mute");
      const storedLight = localStorage.getItem("aura_v3_light");
      
      if (storedTasks) setTasks(JSON.parse(storedTasks));
      if (storedNotes) setNotes(JSON.parse(storedNotes));
      if (storedTheme) setCurrentTheme(storedTheme);
      if (storedPattern) setCurrentPattern(storedPattern);
      if (storedMute) setIsMuted(JSON.parse(storedMute));
      if (storedLight) setIsLightMode(JSON.parse(storedLight));
    } catch (e) {
      console.warn("Local storage cache hydration skipped", e);
    }
  }, []);

  useEffect(() => { localStorage.setItem("aura_v3_tasks", JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem("aura_v3_notes", JSON.stringify(notes)); }, [notes]);
  useEffect(() => { localStorage.setItem("aura_v3_theme", currentTheme); }, [currentTheme]);
  useEffect(() => { localStorage.setItem("aura_v3_pattern", currentPattern); }, [currentPattern]);
  useEffect(() => { localStorage.setItem("aura_v3_mute", JSON.stringify(isMuted)); }, [isMuted]);
  useEffect(() => { localStorage.setItem("aura_v3_light", JSON.stringify(isLightMode)); }, [isLightMode]);

  // Pomodoro Counting Logic Engine
  useEffect(() => {
    if (timerRunning) {
      timerIntervalRef.current = setInterval(() => {
        setPomodoroTime((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            setTimerRunning(false);
            playSound("alarm", isMuted);
            alert(`${timerMode} cycle complete!`);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerIntervalRef.current);
    }
    return () => clearInterval(timerIntervalRef.current);
  }, [timerRunning, timerMode, isMuted]);

  // ==========================================
  // COMPONENT ACTIONS
  // ==========================================
  const triggerAudioClick = () => playSound("click", isMuted);

  const handleTabChange = (tabName) => {
    triggerAudioClick();
    setActiveTab(tabName);
  };

  const handleAddTask = (e) => {
    if (e.key === "Enter" || e.type === "click") {
      const cleanText = taskInput.trim();
      if (!cleanText) return;
      triggerAudioClick();
      const newTask = { id: ++idRef.current, text: cleanText, priority: taskPriority, completed: false, dateKey: null };
      setTasks((prev) => [newTask, ...prev]);
      setTaskInput("");
    }
  };

  const handleAddCalendarTask = () => {
    const cleanText = calendarTaskInput.trim();
    if (!cleanText || !selectedDateKey) return;
    triggerAudioClick();
    const newTask = { id: ++idRef.current, text: cleanText, priority: "Medium", completed: false, dateKey: selectedDateKey };
    setTasks((prev) => [newTask, ...prev]);
    setCalendarTaskInput("");
  };

  const toggleTaskComplete = (id) => {
    triggerAudioClick();
    setTasks((s) => s.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const removeTask = (id) => {
    triggerAudioClick();
    setTasks((s) => s.map((t) => (t.id === id ? { ...t, removing: true } : t)));
    setTimeout(() => setTasks((s) => s.filter((t) => t.id !== id)), 200);
  };

  const handleAddNote = () => {
    if (!noteTitle.trim() && !noteContent.trim()) return;
    triggerAudioClick();
    const newNote = { id: Date.now(), title: noteTitle || "Untitled Note", content: noteContent || "" };
    setNotes([newNote, ...notes]);
    setNoteTitle("");
    setNoteContent("");
  };

  const deleteNote = (id) => {
    triggerAudioClick();
    setNotes(notes.filter((n) => n.id !== id));
    if (editingNoteId === id) setEditingNoteId(null);
  };

  const startEditing = (note) => {
    triggerAudioClick();
    setEditingNoteId(note.id);
    setEditingContent(note.content);
  };

  const saveNoteEdit = (id) => {
    triggerAudioClick();
    setNotes(notes.map(n => n.id === id ? { ...n, content: editingContent } : n));
    setEditingNoteId(null);
  };

  const configureTimerPreset = (mode, seconds) => {
    triggerAudioClick();
    setTimerRunning(false);
    setIsEditingTimer(false);
    setTimerMode(mode);
    setPomodoroTime(seconds);
    
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    setInputMinutes(mins.toString().padStart(2, "0"));
    setInputSeconds(secs.toString().padStart(2, "0"));
  };

  const handleSaveManualTimer = () => {
    triggerAudioClick();
    const parseMins = Math.max(0, parseInt(inputMinutes, 10) || 0);
    const parseSecs = Math.max(0, Math.min(59, parseInt(inputSeconds, 10) || 0));
    
    const totalSeconds = (parseMins * 60) + parseSecs;
    setPomodoroTime(totalSeconds);
    setInputMinutes(parseMins.toString().padStart(2, "0"));
    setInputSeconds(parseSecs.toString().padStart(2, "0"));
    setIsEditingTimer(false);
  };

  const formatTimerDisplay = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const monthsList = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const handlePrevMonth = () => {
    triggerAudioClick();
    if (currentMonth === 0) {
      if (currentYear > 2026) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      }
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    triggerAudioClick();
    if (currentMonth === 11) {
      if (currentYear < 2030) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      }
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const totalDaysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  let firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
  firstDayIndex = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const standardTasks = tasks.filter(t => !t.dateKey);
  const filteredNotes = notes.filter(n =>
    n.title.toLowerCase().includes(searchNoteQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchNoteQuery.toLowerCase())
  );

  return (
    <div className={`aura-app core-viewport-stretch ${isLightMode ? "light-framework" : "dark-framework"} theme-${currentTheme.replace(" ", "-").toLowerCase()} pattern-${currentPattern.replace(" ", "-").toLowerCase()}`}>
      
      {/* GLOBAL APPLICATION BAR */}
      <header className="topbar">
        <div className="brand" onClick={triggerAudioClick}>
          <span className="name">AuraSpace</span>
          <span className="badge">IQ</span>
        </div>
        
        <nav className="nav">
          {[
            { id: "Tasks", label: "📋 To-Do Hub" },
            { id: "Calendar", label: "📅 Timeline Matrix" },
            { id: "Focus Room", label: "🧠 Focus Room" },
            { id: "Foundry Notes", label: "🗒️ Foundry Notes" },
            { id: "Customizer", label: "🎨 Customizer" }
          ].map((tab) => (
            <div
              key={tab.id}
              className={`nav-item ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.label}
            </div>
          ))}
        </nav>

        <div className="utility-controls-cluster">
          <button 
            className={`util-pill btn-secondary ${isMuted ? "muted" : "active-audio"}`} 
            onClick={() => { setIsMuted(!isMuted); playSound("click", !isMuted); }}
            title={isMuted ? "Turn Sound ON" : "Mute Sound"}
          >
            {isMuted ? "🔇 Sound: OFF" : "🔊 Sound: ON"}
          </button>

          <button 
            className="util-pill theme-toggle-btn"
            onClick={() => { triggerAudioClick(); setIsLightMode(!isLightMode); }}
            title="Toggle App Framework Theme Mode"
          >
            {isLightMode ? "🌙 Dark View" : "☀️ Light View"}
          </button>
        </div>
      </header>

      {/* MAIN WORKSPACE VIEWPORT */}
      <main className="main-content animate-fade">
        
        {/* VIEW 1: TO-DO HUB */}
        {activeTab === "Tasks" && (
          <section className="panel glass max-width-centered">
            <div className="panel-header">
              <h2>Task Master Hub</h2>
              <div className="counter">Global Metrics: <strong>{tasks.filter(t => t.completed).length}/{tasks.length}</strong> Completed</div>
            </div>

            <div className="task-input-layout">
              <input
                className="form-input"
                placeholder="Create high-priority assignment and press Enter..."
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                onKeyDown={handleAddTask}
              />
              <select 
                className="form-select"
                value={taskPriority} 
                onChange={(e) => { triggerAudioClick(); setTaskPriority(e.target.value); }}
              >
                <option value="High">🔴 High</option>
                <option value="Medium">🟡 Medium</option>
                <option value="Low">🟢 Low</option>
              </select>
              <button className="btn-accent" onClick={handleAddTask}>Add Task</button>
            </div>

            <ul className="task-list">
              {standardTasks.map((t) => (
                <li key={t.id} className={`task-card ${t.completed ? "completed" : ""} ${t.removing ? "removing" : ""}`}>
                  <label className="task-interactive-area">
                    <input
                      type="checkbox"
                      checked={t.completed}
                      onChange={() => toggleTaskComplete(t.id)}
                    />
                    <span className={`priority-tag p-${t.priority.toLowerCase()}`}>{t.priority}</span>
                    <span className="task-label-text">{t.text}</span>
                  </label>
                  <button className="delete-trigger" onClick={() => removeTask(t.id)}>✕</button>
                </li>
              ))}
              {standardTasks.length === 0 && <div className="empty-state">All tracks clear! Add a target goal above.</div>}
            </ul>
          </section>
        )}

        {/* VIEW 2: CALENDAR TIMELINE */}
        {activeTab === "Calendar" && (
          <div className="grid two-column">
            <section className="panel glass">
              <div className="panel-header">
                <h2>{monthsList[currentMonth]} {currentYear}</h2>
                <div className="calendar-controls">
                  <button className="btn-secondary arrow-btn" onClick={handlePrevMonth} disabled={currentYear === 2026 && currentMonth === 0}>◀</button>
                  <span className="year-limit-stamp">2026 - 2030 Range Matrix</span>
                  <button className="btn-secondary arrow-btn" onClick={handleNextMonth} disabled={currentYear === 2030 && currentMonth === 11}>▶</button>
                </div>
              </div>

              <div className="calendar-grid-wrapper">
                <div className="days-header">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d}>{d}</div>)}
                </div>
                <div className="days-mesh">
                  {Array.from({ length: firstDayIndex }).map((_, idx) => (
                    <div key={`empty-${idx}`} className="calendar-cell pad-blank"></div>
                  ))}
                  
                  {Array.from({ length: totalDaysInMonth }).map((_, i) => {
                    const dayNum = i + 1;
                    const dateStringKey = `${currentYear}-${(currentMonth + 1).toString().padStart(2, "0")}-${dayNum.toString().padStart(2, "0")}`;
                    const dayTasks = tasks.filter(t => t.dateKey === dateStringKey);
                    const isSelected = selectedDateKey === dateStringKey;

                    return (
                      <div 
                        key={dayNum} 
                        className={`calendar-cell actionable ${isSelected ? "today" : ""} ${dayTasks.length > 0 ? "has-event" : ""}`}
                        onClick={() => { triggerAudioClick(); setSelectedDateKey(dateStringKey); }}
                      >
                        <span className="cell-number">{dayNum}</span>
                        {dayTasks.length > 0 && <span className="event-dot-counter">{dayTasks.length}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="panel glass subtle-darker-card">
              <h3>Date Context Registry</h3>
              {selectedDateKey ? (
                <div>
                  <p className="selected-date-indicator">Active Target: <strong>{selectedDateKey}</strong></p>
                  
                  <div className="task-input-layout" style={{ marginBottom: '20px' }}>
                    <input 
                      className="form-input"
                      placeholder="Add an objective scheduled for this date..."
                      value={calendarTaskInput}
                      onChange={(e) => setCalendarTaskInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddCalendarTask()}
                    />
                    <button className="btn-accent" onClick={handleAddCalendarTask}>Schedule</button>
                  </div>

                  <h4 style={{ fontSize: '13px', opacity: 0.5, textTransform: 'uppercase', marginBottom: '10px' }}>Slotted Items</h4>
                  <ul className="task-list">
                    {tasks.filter(t => t.dateKey === selectedDateKey).map(t => (
                      <li key={t.id} className={`task-card ${t.completed ? "completed" : ""} ${t.removing ? "removing" : ""}`} style={{ padding: '10px' }}>
                        <label className="task-interactive-area">
                          <input type="checkbox" checked={t.completed} onChange={() => toggleTaskComplete(t.id)} />
                          <span className="task-label-text" style={{ fontSize: '13px' }}>{t.text}</span>
                        </label>
                        <button className="delete-trigger" onClick={() => removeTask(t.id)}>✕</button>
                      </li>
                    ))}
                    {tasks.filter(t => t.dateKey === selectedDateKey).length === 0 && (
                      <div className="empty-state" style={{ padding: '12px 0' }}>No timed checkpoints logged for this layout footprint.</div>
                    )}
                  </ul>
                </div>
              ) : (
                <div className="empty-state" style={{ paddingTop: '40px' }}>Select an explicit cell on the calendar matrix to construct or view timed scheduled tasks.</div>
              )}
            </section>
          </div>
        )}

        {/* VIEW 3: POMODORO TIMER */}
        {activeTab === "Focus Room" && (
          <div className="panel glass centered-narrow-layout">
            <div className="panel-header centralize">
              <h2>Aura Pomodoro Interval Matrix</h2>
              <span className={`session-badge mode-${timerMode.toLowerCase()}`}>{timerMode} Session</span>
            </div>

            <div className="radial-timer-display" title="Click text to edit timer duration manual bounds">
              {isEditingTimer ? (
                <div className="timer-manual-edit-wrapper" onClick={(e) => e.stopPropagation()}>
                  <div className="inline-inputs-row">
                    <input 
                      type="number" 
                      className="form-input timer-edit-box" 
                      value={inputMinutes} 
                      maxLength={3}
                      onChange={(e) => setInputMinutes(e.target.value)}
                    />
                    <span className="colon-splitter">:</span>
                    <input 
                      type="number" 
                      className="form-input timer-edit-box" 
                      value={inputSeconds} 
                      maxLength={2}
                      onChange={(e) => setInputSeconds(e.target.value)}
                    />
                  </div>
                  <button className="btn-accent save-timer-pill" onClick={handleSaveManualTimer}>Lock Time</button>
                </div>
              ) : (
                <div className="timer-digits cursor-clickable-text" onClick={() => { triggerAudioClick(); setTimerRunning(false); setIsEditingTimer(true); }}>
                  {formatTimerDisplay(pomodoroTime)}
                  <span className="edit-hint-label">Click to Edit</span>
                </div>
              )}
            </div>

            <div className="timer-controls-row">
              <button className="btn-secondary" onClick={() => configureTimerPreset("Work", 1500)}>🧠 Work Focus (25m)</button>
              <button className="btn-secondary" onClick={() => configureTimerPreset("Short Break", 300)}>☕ Short Rest (5m)</button>
              <button className="btn-secondary" onClick={() => configureTimerPreset("Long Break", 900)}>🏝️ Long Rest (15m)</button>
            </div>

            <div className="action-trigger-row">
              <button 
                className={`btn-master-trigger ${timerRunning ? "running" : ""}`}
                onClick={() => { triggerAudioClick(); setTimerRunning(!timerRunning); }}
                disabled={isEditingTimer}
              >
                {timerRunning ? "⏸️ Pause Interval" : "▶️ Start Engine"}
              </button>
              <button 
                className="btn-reset" 
                onClick={() => configureTimerPreset(timerMode, timerMode === "Work" ? 1500 : timerMode === "Short Break" ? 300 : 900)}
              >
                🔄 Reset Time
              </button>
            </div>
          </div>
        )}

        {/* VIEW 4: CREATIVE NOTES VAULT */}
        {activeTab === "Foundry Notes" && (
          <div className="grid dynamic-notes-layout">
            <section className="panel glassNote">
              <h3>Forge New Core Note</h3>
              <div className="note-form">
                <input 
                  className="form-input" 
                  placeholder="Note Title Header..." 
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                />
                <textarea 
                  className="form-textarea" 
                  placeholder="Type immersive creative content guidelines, design scopes, or scripts..." 
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                />
                <button className="btn-accent expand-button" onClick={handleAddNote}>Commit Note to Vault</button>
              </div>
            </section>

            <section className="panel glass">
              <div className="panel-header">
                <h2>Notes Directory Index</h2>
                <input 
                  className="form-input search-note" 
                  placeholder="🔍 Search active files instantly..." 
                  value={searchNoteQuery}
                  onChange={(e) => setSearchNoteQuery(e.target.value)}
                />
              </div>
              
              <div className="notes-canvas-grid">
                {filteredNotes.map((note) => (
                  <div key={note.id} className="note-card-item">
                    <div className="note-card-header">
                      <h4>{note.title}</h4>
                      <button className="note-destroy" onClick={() => deleteNote(note.id)}>✕</button>
                    </div>
                    
                    {editingNoteId === note.id ? (
                      <div className="edit-note-inline">
                        <textarea
                          className="form-textarea inline-edit-box"
                          value={editingContent}
                          onChange={(e) => setEditingContent(e.target.value)}
                          style={{ height: '100px', fontSize: '13px', padding: '10px', marginTop: '8px' }}
                        />
                        <button className="btn-accent" style={{ padding: '6px 12px', marginTop: '8px', fontSize: '12px', width: '100%' }} onClick={() => saveNoteEdit(note.id)}>
                          💾 Save Changes
                        </button>
                      </div>
                    ) : (
                      <p className="note-body-paragraph" onClick={() => startEditing(note)} style={{ cursor: 'pointer', minHeight: '40px' }} title="Click directly on text string block to modify contents">
                        {note.content || <em style={{ opacity: 0.4 }}>Empty note. Click to write...</em>}
                      </p>
                    )}
                  </div>
                ))}
                {filteredNotes.length === 0 && <div className="empty-state">No context assets available.</div>}
              </div>
            </section>
          </div>
        )}

        {/* VIEW 5: CONFIGURATION CUSTOMIZER */}
        {activeTab === "Customizer" && (
          <div className="panel glass centered-narrow-layout">
            <h2 className="customizer-main-title">Aura Workspace Appearance Engine</h2>
            <p className="customizer-subtitle">Dynamically toggle workspace styling parameters and geometric structure patterns on the fly.</p>
            
            <div className="customizer-options-block">
              <div className="config-group">
                <h3>Visual Color Scheme Palettes</h3>
                <div className="selection-buttons-mesh">
                  {["Midnight Gold", "Deep Plum", "Cyber Blue", "Emerald Slate", "Cozy Sakura", "Soft Cloud"].map((theme) => (
                    <button
                      key={theme}
                      className={`selector-pill ${currentTheme === theme ? "selected" : ""}`}
                      onClick={() => { triggerAudioClick(); setCurrentTheme(theme); }}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>

              <div className="config-group">
                <h3>Geometric Accent Grid Overlays</h3>
                <div className="selection-buttons-mesh">
                  {["Sleek Grid", "Tech Dots", "Cozy Doodles", "Minimalist Blank"].map((pattern) => (
                    <button
                      key={pattern}
                      className={`selector-pill ${currentPattern === pattern ? "selected" : ""}`}
                      onClick={() => { triggerAudioClick(); setCurrentPattern(pattern); }}
                    >
                      {pattern}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ==========================================
          REFINED STYLE SHEET SYSTEM WITH SVGS
         ========================================== */}
      <style>{`
        /* DARK PALETTE TOKENS MATRIX */
        .dark-framework.theme-midnight-gold {
          --bg-base: #060606; --card-base: #121212; --accent-primary: #D4AF37;
          --accent-glow: rgba(212, 175, 55, 0.15); --border-muted: rgba(212, 175, 55, 0.2); --text-main: #EAEAEA;
          --text-muted: rgba(234, 234, 234, 0.6);
        }
        .dark-framework.theme-deep-plum {
          --bg-base: #0a040b; --card-base: #160d1b; --accent-primary: #9d4edd;
          --accent-glow: rgba(157, 78, 221, 0.18); --border-muted: rgba(157, 78, 221, 0.25); --text-main: #f3e8ff;
          --text-muted: rgba(243, 232, 255, 0.6);
        }
        .dark-framework.theme-cyber-blue {
          --bg-base: #020813; --card-base: #0b1528; --accent-primary: #00b4d8;
          --accent-glow: rgba(0, 180, 216, 0.2); --border-muted: rgba(0, 180, 216, 0.25); --text-main: #e0f2fe;
          --text-muted: rgba(224, 242, 254, 0.6);
        }
        .dark-framework.theme-emerald-slate {
          --bg-base: #030a08; --card-base: #0d1a16; --accent-primary: #2ec4b6;
          --accent-glow: rgba(46, 196, 182, 0.18); --border-muted: rgba(46, 196, 182, 0.2); --text-main: #e6fdfa;
          --text-muted: rgba(230, 253, 250, 0.6);
        }
        .dark-framework.theme-cozy-sakura {
          --bg-base: #120a0e; --card-base: #1e1219; --accent-primary: #ffb3c6;
          --accent-glow: rgba(255, 179, 198, 0.15); --border-muted: rgba(255, 179, 198, 0.2); --text-main: #ffe5ec;
          --text-muted: rgba(255, 229, 236, 0.6);
        }
        .dark-framework.theme-soft-cloud {
          --bg-base: #0a1118; --card-base: #121c27; --accent-primary: #90e0ef;
          --accent-glow: rgba(144, 224, 239, 0.15); --border-muted: rgba(144, 224, 239, 0.2); --text-main: #caf0f8;
          --text-muted: rgba(202, 240, 248, 0.6);
        }

        /* LIGHT PALETTE TOKENS MATRIX */
        .light-framework.theme-midnight-gold {
          --bg-base: #faf8f2; --card-base: #ffffff; --accent-primary: #b38f1b;
          --accent-glow: rgba(179, 143, 27, 0.12); --border-muted: rgba(179, 143, 27, 0.25); --text-main: #262216;
          --text-muted: rgba(38, 34, 22, 0.7);
        }
        .light-framework.theme-deep-plum {
          --bg-base: #fbf7fd; --card-base: #ffffff; --accent-primary: #7b2cbf;
          --accent-glow: rgba(123, 44, 191, 0.08); --border-muted: rgba(123, 44, 191, 0.25); --text-main: #24192d;
          --text-muted: rgba(36, 25, 45, 0.7);
        }
        .light-framework.theme-cyber-blue {
          --bg-base: #f0f7fc; --card-base: #ffffff; --accent-primary: #0077b6;
          --accent-glow: rgba(0, 119, 182, 0.08); --border-muted: rgba(0, 119, 182, 0.25); --text-main: #0f2537;
          --text-muted: rgba(15, 37, 55, 0.7);
        }
        .light-framework.theme-emerald-slate {
          --bg-base: #f2faf8; --card-base: #ffffff; --accent-primary: #0f9f90;
          --accent-glow: rgba(15, 159, 144, 0.08); --border-muted: rgba(15, 159, 144, 0.25); --text-main: #0c2b27;
          --text-muted: rgba(12, 43, 39, 0.7);
        }
        .light-framework.theme-cozy-sakura {
          --bg-base: #fff0f3; --card-base: #ffffff; --accent-primary: #ff758f;
          --accent-glow: rgba(255, 117, 143, 0.12); --border-muted: rgba(255, 117, 143, 0.3); --text-main: #590d22;
          --text-muted: rgba(89, 13, 34, 0.7);
        }
        .light-framework.theme-soft-cloud {
          --bg-base: #edf6f9; --card-base: #ffffff; --accent-primary: #00b4d8;
          --accent-glow: rgba(0, 180, 216, 0.1); --border-muted: rgba(0, 180, 216, 0.3); --text-main: #03045e;
          --text-muted: rgba(3, 4, 94, 0.7);
        }

        /* VIEWPORT CONFIGURATION STRETCH */
        html, body, #root { margin: 0; padding: 0; min-height: 100vh; background-color: #000; width: 100%; overflow-x: hidden; }
        
        .core-viewport-stretch {
          min-height: 100vh; width: 100vw; max-width: 100%;
          background-color: var(--bg-base); color: var(--text-main);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          padding: 24px 40px;
          box-sizing: border-box; transition: background-color 0.3s ease, color 0.3s ease;
          position: relative;
        }

        /* NAVIGATION & BRAND SYSTEM */
        .topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; border-bottom: 1px solid var(--border-muted); padding-bottom: 18px; flex-wrap: wrap; gap: 16px; position: relative; z-index: 5; }
        .brand { display: flex; align-items: baseline; gap: 8px; cursor: pointer; }
        .name { font-size: 24px; font-weight: 900; letter-spacing: -0.5px; }
        .badge { font-size: 11px; font-weight: 900; background: var(--accent-glow); color: var(--accent-primary); border: 1px solid var(--accent-primary); padding: 2px 6px; border-radius: 4px; }
        
        .nav { display: flex; gap: 10px; flex-wrap: wrap; }
        .nav-item { font-size: 14px; font-weight: 600; color: var(--text-muted); cursor: pointer; padding: 8px 16px; border-radius: 8px; transition: all 0.2s ease; opacity: 0.85; }
        .nav-item:hover, .nav-item.active { color: var(--accent-primary); background: var(--accent-glow); opacity: 1; }

        .utility-controls-cluster { display: flex; gap: 10px; align-items: center; }
        .util-pill { font-size: 12px; font-weight: 700; padding: 8px 14px; border-radius: 20px; text-transform: uppercase; cursor: pointer; border: 1px solid var(--border-muted); background: transparent; color: inherit; }
        .util-pill.active-audio { border-color: var(--accent-primary); color: var(--accent-primary); background: var(--accent-glow); }
        .util-pill.muted { opacity: 0.5; }
        .theme-toggle-btn { background: var(--text-main) !important; color: var(--bg-base) !important; border: none !important; font-weight: 700; }

        /* CORE WORKSPACE RECTANGLES */
        .main-content { position: relative; z-index: 5; }
        .grid { display: grid; gap: 24px; align-items: start; width: 100%; box-sizing: border-box; }
        .grid.two-column { grid-template-columns: 1.2fr 0.8fr; }
        .grid.dynamic-notes-layout { grid-template-columns: 360px 1fr; }
        .max-width-centered { max-width: 900px; margin: 0 auto; }
        .centered-narrow-layout { max-width: 650px; margin: 30px auto 0 auto; text-align: center; }

        .panel { background-color: var(--card-base); border: 1px solid var(--border-muted); border-radius: 16px; padding: 26px; box-shadow: 0 16px 48px rgba(0,0,0,0.2); box-sizing: border-box; position: relative; z-index: 6; }
        .light-framework .panel { box-shadow: 0 12px 32px rgba(0,0,0,0.06); border-color: rgba(0,0,0,0.08); }
        .subtle-darker-card { background: rgba(0,0,0,0.05); }
        .dark-framework .subtle-darker-card { background: rgba(0,0,0,0.25); }
        
        .panel-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 22px; }
        .panel-header h2 { font-size: 20px; margin: 0; font-weight: 800; }
        
        .customizer-main-title { color: var(--text-main) !important; font-weight: 800; margin-bottom: 8px; }
        .customizer-subtitle { color: var(--text-muted) !important; font-size: 14px; margin-top: 0; margin-bottom: 24px; }
        
        .counter, .year-limit-stamp { font-size: 13px; font-weight: 600; color: var(--text-muted); }
        .calendar-controls { display: flex; align-items: center; gap: 14px; }
        .arrow-btn { padding: 6px 12px; font-size: 12px; font-weight: 800; }

        /* INPUTS & ACCENTS */
        .task-input-layout { display: flex; gap: 12px; width: 100%; }
        .form-input, .form-select, .form-textarea { background-color: rgba(0,0,0,0.04); border: 1px solid var(--border-muted); color: inherit; padding: 12px 16px; border-radius: 10px; outline: none; font-size: 14px; }
        .dark-framework .form-input, .dark-framework .form-select, .dark-framework .form-textarea { background-color: rgba(0,0,0,0.35); }
        .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--accent-primary); }
        .form-input { flex-grow: 1; }
        .form-textarea { width: 100%; height: 150px; resize: none; font-family: inherit; }
        .selected-date-indicator { font-size: 14px; color: var(--accent-primary); font-weight: 700; margin-top: -8px; margin-bottom: 18px; }

        .btn-accent { background-color: var(--accent-primary); color: #000; font-weight: 700; border: none; padding: 0 22px; border-radius: 10px; cursor: pointer; font-size: 14px; transition: opacity 0.2s; }
        .btn-accent:hover { opacity: 0.9; }
        .expand-button { width: 100%; padding: 14px; margin-top: 8px; }
        .btn-secondary { background-color: transparent; color: inherit; border: 1px solid var(--border-muted); border-radius: 10px; cursor: pointer; font-size: 13px; font-weight: 600; transition: all 0.2s; }
        .btn-secondary:hover { background: var(--accent-glow); border-color: var(--accent-primary); }

        /* LIST & MANAGEMENT CARDS */
        .task-list { padding: 0; margin: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .task-card { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; background: rgba(128,128,128,0.06); border: 1px solid var(--border-muted); border-radius: 12px; }
        .task-interactive-area { display: flex; align-items: center; gap: 14px; width: 100%; cursor: pointer; }
        .task-interactive-area input[type="checkbox"] { width: 16px; height: 16px; accent-color: var(--accent-primary); }
        .task-label-text { font-size: 14px; font-weight: 500; }
        .priority-tag { font-size: 10px; font-weight: 800; padding: 3px 7px; border-radius: 5px; text-transform: uppercase; }
        .priority-tag.p-high { background: rgba(239,68,68,0.15); color: #ef4444; }
        .priority-tag.p-medium { background: rgba(245,158,11,0.15); color: #b45309; }
        .dark-framework .priority-tag.p-medium { color: #fbbf24; }
        .priority-tag.p-low { background: rgba(16,185,129,0.15); color: #047857; }
        .dark-framework .priority-tag.p-low { color: #34d399; }
        .task-card.completed { opacity: 0.4; text-decoration: line-through; }
        .delete-trigger, .note-destroy { background: transparent; border: none; color: rgba(128,128,128,0.5); cursor: pointer; font-size: 14px; padding: 4px; }
        .delete-trigger:hover, .note-destroy:hover { color: #ef4444; }

        /* TIMELINE GRAPH CONFIGS */
        .calendar-grid-wrapper { display: flex; flex-direction: column; gap: 10px; }
        .days-header { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; font-size: 13px; color: var(--text-muted); font-weight: 700; }
        .days-mesh { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; }
        .calendar-cell { aspect-ratio: 1; background: rgba(128,128,128,0.06); border: 1px solid var(--border-muted); border-radius: 10px; display: flex; align-items: center; justify-content: center; position: relative; }
        .calendar-cell.actionable { cursor: pointer; transition: all 0.15s ease; }
        .calendar-cell.actionable:hover { background: var(--accent-glow); border-color: var(--accent-primary); }
        .calendar-cell.pad-blank { opacity: 0.05; }
        .calendar-cell.today { border: 2px solid var(--accent-primary); background-color: var(--accent-glow); }
        .calendar-cell.today .cell-number { color: var(--accent-primary); font-weight: 800; }
        .cell-number { font-size: 14px; font-weight: 600; }
        .event-dot-counter { position: absolute; bottom: 5px; right: 5px; background: var(--accent-primary); color: #000; font-size: 9px; font-weight: 900; padding: 1px 5px; border-radius: 6px; }

        /* RADIAL FOCUS TIMER MODULE */
        .radial-timer-display { width: 220px; height: 220px; border-radius: 50%; border: 4px dashed var(--border-muted); margin: 30px auto; display: flex; align-items: center; justify-content: center; background: rgba(128,128,128,0.02); position: relative; }
        .timer-digits { font-size: 44px; font-weight: 800; font-variant-numeric: tabular-nums; display: flex; flex-direction: column; align-items: center; }
        .cursor-clickable-text { cursor: pointer; transition: color 0.2s; }
        .cursor-clickable-text:hover { color: var(--accent-primary); }
        .edit-hint-label { font-size: 10px; font-weight: 700; text-transform: uppercase; opacity: 0.5; letter-spacing: 0.5px; margin-top: 4px; }
        
        .timer-manual-edit-wrapper { display: flex; flex-direction: column; align-items: center; gap: 8px; }
        .inline-inputs-row { display: flex; align-items: center; justify-content: center; gap: 4px; }
        .timer-edit-box { width: 64px; text-align: center; font-size: 28px; font-weight: 800; padding: 4px; border-radius: 8px; }
        .colon-splitter { font-size: 26px; font-weight: 800; opacity: 0.5; }
        .save-timer-pill { padding: 4px 12px; font-size: 11px; border-radius: 6px; margin-top: 4px; }

        .timer-controls-row { display: flex; justify-content: center; gap: 10px; margin-bottom: 24px; flex-wrap: wrap; }
        .action-trigger-row { display: flex; justify-content: center; gap: 16px; align-items: center; }
        .btn-master-trigger { background-color: var(--accent-primary); border: none; font-size: 15px; font-weight: 700; padding: 14px 32px; border-radius: 30px; cursor: pointer; color: #000; transition: all 0.2s; }
        .btn-master-trigger.running { background-color: #ef4444; color: #fff; }
        .btn-reset { background: transparent; border: 1px solid var(--border-muted); padding: 12px 22px; border-radius: 30px; cursor: pointer; font-size: 14px; font-weight: 600; }

        /* DIRECTORY ENGINE */
        .notes-canvas-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
        .note-card-item { background: rgba(128,128,128,0.04); border: 1px solid var(--border-muted); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 10px; }
        .note-card-header h4 { margin: 0; font-size: 15px; font-weight: 700; color: var(--accent-primary); }
        .note-body-paragraph { margin: 0; font-size: 13px; opacity: 0.8; line-height: 1.5; }

        /* CUSTOMIZER SELECTION HOODS */
        .customizer-options-block { display: flex; flex-direction: column; gap: 28px; }
        .config-group h3 { font-size: 13px; color: var(--text-muted); text-transform: uppercase; margin-bottom: 12px; font-weight: 700; letter-spacing: 0.5px; opacity: 0.9; }
        .selection-buttons-mesh { display: flex; gap: 10px; flex-wrap: wrap; }
        .selector-pill { background-color: rgba(128,128,128,0.06); border: 1px solid var(--border-muted); color: inherit; padding: 10px 22px; border-radius: 20px; cursor: pointer; font-size: 13px; font-weight: 600; transition: all 0.15s; position: relative; z-index: 10; }
        .selector-pill:hover { border-color: var(--accent-primary); }
        .selector-pill.selected { background-color: var(--accent-primary); color: #000; border-color: var(--accent-primary); }

        /* ====================================================================
           ENDLESS TILING COMPREHENSIVE VECTOR PATTERNS (Ref. image_47afa4.png)
           ==================================================================== */
        .core-viewport-stretch::before {
          content: ""; position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 1; pointer-events: none;
        }

        /* 1. Sleek Grid Overlay Configuration */
        .pattern-sleek-grid::before {
          background-image: linear-gradient(var(--border-muted) 1px, transparent 1px), linear-gradient(90deg, var(--border-muted) 1px, transparent 1px); 
          background-size: 60px 60px; opacity: 0.4;
        }

        /* 2. Tech Dots Configuration */
        .pattern-tech-dots::before {
          background-image: radial-gradient(var(--border-muted) 1.5px, transparent 1.5px); 
          background-size: 30px 30px; opacity: 0.5;
        }

        /* 3. Cozy Doodles Vector Asset Engine (Replicates image_47afa4.png teddy/bunny patterns via raw SVGs) */
        .light-framework.pattern-cozy-doodles::before {
          opacity: 0.14; background-size: 160px 160px; background-repeat: repeat;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' width='120' height='120'%3E%3Cg fill='%23b38f1b' fill-opacity='0.85'%3E%3C!-- Teddy Bear Face Loop --%3E%3Ccircle cx='30' cy='35' r='14' /%3E%3Ccircle cx='14' cy='22' r='6' /%3E%3Ccircle cx='46' cy='22' r='6' /%3E%3C!-- Bunny Rabbit Face Loop --%3E%3Ccircle cx='90' cy='85' r='12' /%3E%3Cpath d='M83 74 c-3 -12 -5 -22 1 -22 c5 0 4 10 2 22' /%3E%3Cpath d='M97 74 c3 -12 5 -22 -1 -22 c-5 0 -4 10 -2 22' /%3E%3C!-- Heart Shaped Specs --%3E%3Cpath d='M20 34 a3 3 0 0 1 5 0 a3 3 0 0 1 5 0 l-5 5 z M32 34 a3 3 0 0 1 5 0 a3 3 0 0 1 5 0 l-5 5 z' stroke='%23b38f1b' stroke-width='1.5' fill='none' /%3E%3C/g%3E%3C/svg%3E");
        }
        .dark-framework.pattern-cozy-doodles::before {
          opacity: 0.09; background-size: 160px 160px; background-repeat: repeat;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' width='120' height='120'%3E%3Cg fill='%23D4AF37' fill-opacity='0.85'%3E%3C!-- Teddy Bear Face Loop --%3E%3Ccircle cx='30' cy='35' r='14' /%3E%3Ccircle cx='14' cy='22' r='6' /%3E%3Ccircle cx='46' cy='22' r='6' /%3E%3C!-- Bunny Rabbit Face Loop --%3E%3Ccircle cx='90' cy='85' r='12' /%3E%3Cpath d='M83 74 c-3 -12 -5 -22 1 -22 c5 0 4 10 2 22' /%3E%3Cpath d='M97 74 c3 -12 5 -22 -1 -22 c-5 0 -4 10 -2 22' /%3E%3C!-- Heart Shaped Specs --%3E%3Cpath d='M20 34 a3 3 0 0 1 5 0 a3 3 0 0 1 5 0 l-5 5 z M32 34 a3 3 0 0 1 5 0 a3 3 0 0 1 5 0 l-5 5 z' stroke='%23D4AF37' stroke-width='1.5' fill='none' /%3E%3C/g%3E%3C/svg%3E");
        }

        /* 4. Minimalist Blank Pattern Override */
        .pattern-minimalist-blank::before { background-image: none !important; }

        .empty-state { text-align: center; color: var(--text-muted); font-size: 13px; padding: 30px 0; font-weight: 500; }
        .session-badge { font-size: 11px; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 20px; background: var(--accent-glow); color: var(--accent-primary); border: 1px solid var(--border-muted); }

        .animate-fade { animation: fadeIn 0.22s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

        @media (max-width: 950px) {
          .grid.two-column, .grid.dynamic-notes-layout { grid-template-columns: 1fr; }
          .topbar { flex-direction: column; text-align: center; }
          .core-viewport-stretch { padding: 20px; }
        }
      `}</style>
    </div>
  );
}
