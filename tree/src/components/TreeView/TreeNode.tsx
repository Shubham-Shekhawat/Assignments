import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Plus, Trash2, Edit2, Loader, Folder, FolderOpen, File } from 'lucide-react';
import type { TreeNodeProps } from './TreeView.types';
import { mockApiCall } from '../../utils/mockApi';

export const TreeNodeComponent: React.FC<TreeNodeProps> = ({ 
  node, 
  onUpdate, 
  onDelete,
  onDragDrop,
  level 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.name);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleToggle = async () => {
    if (!node.hasChildren) return;

    if (!node.isExpanded && !node.children) {
      onUpdate({ ...node, isLoading: true });
      const children = await mockApiCall(node.id);
      onUpdate({ ...node, children, isExpanded: true, isLoading: false });
    } else {
      onUpdate({ ...node, isExpanded: !node.isExpanded });
    }
  };

  const handleAddChild = () => {
    const newChild = {
      id: `${node.id}-new-${Date.now()}`,
      name: 'New Node',
      hasChildren: false,
    };

    const children = node.children || [];
    onUpdate({
      ...node,
      children: [...children, newChild],
      hasChildren: true,
      isExpanded: true,
    });
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${node.name}" and all its children?`)) {
      onDelete(node.id);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (editValue.trim()) {
      onUpdate({ ...node, name: editValue.trim() });
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setEditValue(node.name);
      setIsEditing(false);
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', node.id);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    
    const draggedId = e.dataTransfer.getData('text/plain');
    onDragDrop(draggedId, node.id);
  };

  return (
    <div style={{ marginLeft: level * 24 }}>
      <div
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '8px 12px',
          borderRadius: '6px',
          backgroundColor: dragOver ? '#eff6ff' : isDragging ? '#f9fafb' : isHovered ? '#f9fafb' : 'transparent',
          border: dragOver ? '2px dashed #3b82f6' : '2px solid transparent',
          cursor: 'move',
          transition: 'all 0.15s ease',
          marginBottom: '2px',
        }}
      >
        {/* Toggle Icon */}
        <div
          onClick={handleToggle}
          style={{
            cursor: node.hasChildren ? 'pointer' : 'default',
            marginRight: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '20px',
            height: '20px',
            color: '#6b7280',
          }}
        >
          {node.isLoading ? (
            <Loader size={16} className="animate-spin" style={{ color: '#3b82f6' }} />
          ) : node.hasChildren ? (
            node.isExpanded ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )
          ) : (
            <span style={{ width: '16px' }} />
          )}
        </div>
        
        {/* File/Folder Icon */}
        <div style={{ marginRight: '8px', display: 'flex', alignItems: 'center' }}>
          {node.hasChildren ? (
            node.isExpanded ? (
              <FolderOpen size={18} style={{ color: '#3b82f6' }} />
            ) : (
              <Folder size={18} style={{ color: '#6b7280' }} />
            )
          ) : (
            <File size={18} style={{ color: '#9ca3af' }} />
          )}
        </div>

        {/* Node Name / Edit Input */}
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSaveEdit}
            onKeyDown={handleKeyDown}
            autoFocus
            style={{
              flex: 1,
              padding: '6px 10px',
              border: '1px solid #3b82f6',
              borderRadius: '4px',
              outline: 'none',
              fontSize: '14px',
              fontWeight: '500',
              color: '#1f2937',
            }}
          />
        ) : (
          <span
            onDoubleClick={handleEdit}
            style={{
              flex: 1,
              fontSize: '14px',
              fontWeight: '500',
              color: '#1f2937',
              userSelect: 'none',
            }}
          >
            {node.name}
          </span>
        )}

        {/* Action Buttons */}
        <div 
          style={{ 
            display: 'flex', 
            gap: '4px',
            marginLeft: '12px',
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.15s ease',
          }}
        >
          <button
            onClick={handleEdit}
            style={{
              padding: '6px',
              border: '1px solid #e5e7eb',
              background: 'white',
              cursor: 'pointer',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              color: '#6b7280',
              transition: 'all 0.15s ease',
            }}
            title="Edit"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#3b82f6';
              e.currentTarget.style.color = '#3b82f6';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.style.color = '#6b7280';
            }}
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={handleAddChild}
            style={{
              padding: '6px',
              border: '1px solid #e5e7eb',
              background: 'white',
              cursor: 'pointer',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              color: '#6b7280',
              transition: 'all 0.15s ease',
            }}
            title="Add Child"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#10b981';
              e.currentTarget.style.color = '#10b981';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.style.color = '#6b7280';
            }}
          >
            <Plus size={14} />
          </button>
          <button
            onClick={handleDelete}
            style={{
              padding: '6px',
              border: '1px solid #e5e7eb',
              background: 'white',
              cursor: 'pointer',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              color: '#6b7280',
              transition: 'all 0.15s ease',
            }}
            title="Delete"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#ef4444';
              e.currentTarget.style.color = '#ef4444';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.style.color = '#6b7280';
            }}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Render Children */}
      {node.isExpanded && node.children && (
        <div>
          {node.children.map((child) => (
            <TreeNodeComponent
              key={child.id}
              node={child}
              level={level + 1}
              onUpdate={(updatedChild) => {
                const newChildren = node.children!.map((c) =>
                  c.id === updatedChild.id ? updatedChild : c
                );
                onUpdate({ ...node, children: newChildren });
              }}
              onDelete={(childId) => {
                const newChildren = node.children!.filter((c) => c.id !== childId);
                onUpdate({ ...node, children: newChildren });
              }}
              onDragDrop={onDragDrop}
            />
          ))}
        </div>
      )}
    </div>
  );
};