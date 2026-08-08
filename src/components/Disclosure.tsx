import React, { useState, useId } from 'react';

interface DisclosureProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const Disclosure: React.FC<DisclosureProps> = ({
  title,
  children,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);
  const contentId = useId();

  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', margin: '10px 0', overflow: 'hidden' }}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          width: '100%',
          textAlign: 'left',
          padding: '12px 16px',
          background: '#f4f4f5',
          border: 'none',
          cursor: 'pointer',
          fontWeight: 'bold',
          display: 'flex',
          justifyContent: 'space-between',
          color: '#333'
        }}
      >
        <span>{title}</span>
        <span>{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div
          id={contentId}
          style={{ padding: '16px', background: '#fff', color: '#333' }}
        >
          {children}
        </div>
      )}
    </div>
  );
};