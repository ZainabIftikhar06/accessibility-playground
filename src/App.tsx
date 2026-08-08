import { useState } from 'react';
import { Disclosure } from './components/Disclosure';
import { Tabs } from './components/Tabs';
import { Modal } from './components/Modal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sampleTabs = [
    {
      id: 'tab1',
      label: 'Overview',
      content: <p>This is the Overview panel content.</p>,
    },
    {
      id: 'tab2',
      label: 'Keyboard Controls',
      content: <p>Use Left and Right arrow keys to navigate between tabs.</p>,
    },
    {
      id: 'tab3',
      label: 'ARIA Roles',
      content: <p>Uses role="tablist", role="tab", and role="tabpanel".</p>,
    },
  ];

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <h1>Accessibility Playground</h1>
      
      <h2>1. Disclosure Component</h2>
      <Disclosure title="What is W3C ARIA?">
        <p>
          W3C ARIA (Accessible Rich Internet Applications) defines ways to make web content and web applications more accessible to people with disabilities.
        </p>
      </Disclosure>

      <h2>2. Tabs Component</h2>
      <Tabs tabs={sampleTabs} />

      <h2>3. Modal Dialog Component</h2>
      <button
        onClick={() => setIsModalOpen(true)}
        style={{
          padding: '10px 20px',
          backgroundColor: '#2563eb',
          color: '#ffffff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
        }}
      >
        Open Modal
      </button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Accessible Modal"
      >
        <p>This modal traps focus inside and can be closed using the Escape key or button.</p>
      </Modal>
    </div>
  );
}

export default App;