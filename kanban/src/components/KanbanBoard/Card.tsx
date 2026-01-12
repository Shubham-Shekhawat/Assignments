import React, { useState } from 'react';
import { Trash2, GripVertical } from 'lucide-react';
import type { CardComponentProps } from './types';

export const CardComponent: React.FC<CardComponentProps> = ({ 
  card, 
  onDelete, 
  onEdit,
  onDragStart 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(card.title);
  const [isHovered, setIsHovered] = useState(false);

  const handleSave = () => {
    if (editValue.trim()) {
      onEdit(card.id, editValue.trim());
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditValue(card.title);
      setIsEditing(false);
    }
  };

  return (
    <div
      draggable={!isEditing}
      onDragStart={(e) => onDragStart(e, card.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: 'white',
        padding: '12px',
        borderRadius: '6px',
        marginBottom: '8px',
        border: '1px solid #e5e7eb',
        cursor: isEditing ? 'text' : 'grab',
        transition: 'all 0.15s ease',
        boxShadow: isHovered ? '0 2px 8px rgba(0,0,0,0.1)' : '0 1px 3px rgba(0,0,0,0.05)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
        <GripVertical 
          size={16} 
          style={{ 
            color: '#9ca3af', 
            marginTop: '2px',
            flexShrink: 0,
            opacity: isEditing ? 0.3 : 1,
          }} 
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            autoFocus
            style={{
              flex: 1,
              padding: '4px 8px',
              border: '1px solid #3b82f6',
              borderRadius: '4px',
              outline: 'none',
              fontSize: '14px',
              color: '#1f2937',
            }}
          />
        ) : (
          <div style={{ flex: 1 }}>
            <p
              onDoubleClick={() => setIsEditing(true)}
              style={{
                margin: 0,
                fontSize: '14px',
                color: '#1f2937',
                lineHeight: '1.5',
                wordBreak: 'break-word',
              }}
            >
              {card.title}
            </p>
          </div>
        )}

        <button
          onClick={() => onDelete(card.id)}
          style={{
            padding: '4px',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            color: '#9ca3af',
            opacity: isHovered ? 1 : 0,
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#ef4444';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#9ca3af';
          }}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
};