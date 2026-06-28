import { useState } from 'react';
import { useJobStore } from './hooks/useJobStore';
import type { JobApplication } from './types';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import KanbanBoard from './components/KanbanBoard';
import JobModal from './components/JobModal';

function App() {
  const store = useJobStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<JobApplication | null>(null);

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (app: JobApplication) => {
    setEditing(app);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
  };

  const handleSave = (data: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editing) {
      store.updateApplication(editing.id, data);
    } else {
      store.addApplication(data);
    }
    closeModal();
  };

  // Unique directions for filter
  const directions = Array.from(new Set(store.applications.map(a => a.direction).filter(Boolean)));

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: '#f1f5f9',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", sans-serif',
        overflow: 'hidden',
      }}
    >
      <Header
        filter={store.filter}
        setFilter={store.setFilter}
        directions={directions}
        onAddNew={openAdd}
      />

      <StatsBar stats={store.stats} />

      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto' }}>
        <KanbanBoard
          getByStage={store.getByStage}
          stageCounts={store.stats.stageCounts}
          onEdit={openEdit}
          onDelete={store.deleteApplication}
          onMove={store.moveApplication}
        />
      </div>

      <JobModal
        open={modalOpen}
        initial={editing}
        onClose={closeModal}
        onSave={handleSave}
      />
    </div>
  );
}

export default App;
