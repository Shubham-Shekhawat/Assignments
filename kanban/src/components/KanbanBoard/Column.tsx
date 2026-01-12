import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { ColumnComponentProps } from './types';
import { CardComponent } from './Card';

export const ColumnComponent: React.FC<ColumnComponentProps> = ({
  column,
  onAddCard,
  onDeleteCard,
  onEditCard,
  onDragStart,
  onDragOver,
  onDrop,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const getColumnColor = (columnId: string) => {
    switch (columnId) {
      case 'todo':
        return { bg: '#eff6ff', border: '#3b82f6', text: '#1e40af' };
      case 'in-progress':
        return { bg: '#fef3c7', border: '#f59e0b', text: '#92400e' };
      case 'done':
        return { bg: '#d1fae5', border: '#10b981', text: '#065f46' };
      default:
        return { bg: '#f3f4f6', border: '#6b7280', text: '#1f2937' };
    }
  };

  const colors = getColumnColor(column.id);

  return (
    <div
      style={{
        backgroundColor: '#f9fafb',
        borderRadius: '8px',
        padding: '16px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid #e5e7eb',
      }}
    >
      {/* Column Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px',
          paddingBottom: '12px',
          borderBottom: `2px solid ${colors.border}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <h3
            style={{
              margin: 0,
              fontSize: '16px',
              fontWeight: '600',
              color: colors.text,
            }}
          >
            {column.title}
          </h3>
          <span
            style={{
              backgroundColor: colors.bg,
              color: colors.text,
              padding: '2px 8px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: '600',
            }}
          >
            {column.cards.length}
          </span>
        </div>
        <button
          onClick={() => onAddCard(column.id)}
          style={{
            padding: '6px',
            border: 'none',
            backgroundColor: colors.border,
            color: 'white',
            cursor: 'pointer',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.8';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Cards Container */}
      <div
        onDragOver={(e) => {
          onDragOver(e);
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          onDrop(e, column.id);
          setIsDragOver(false);
        }}
        style={{
          flex: 1,
          minHeight: '200px',
          backgroundColor: isDragOver ? colors.bg : 'transparent',
          borderRadius: '6px',
          padding: '4px',
          transition: 'background-color 0.15s ease',
          border: isDragOver ? `2px dashed ${colors.border}` : '2px dashed transparent',
        }}
      >
        {column.cards.length === 0 ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: '#9ca3af',
              fontSize: '14px',
              textAlign: 'center',
              padding: '20px',
            }}
          >
            No cards yet. Click + to add one.
          </div>
        ) : (
          column.cards.map((card) => (
            <CardComponent
              key={card.id}
              card={card}
              onDelete={onDeleteCard}
              onEdit={onEditCard}
              onDragStart={onDragStart}
            />
          ))
        )}
      </div>
    </div>
  );
};