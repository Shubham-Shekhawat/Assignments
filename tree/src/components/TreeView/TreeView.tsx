import React, { useState } from 'react';
import { Plus, FolderTree } from 'lucide-react';
import type { TreeNode, TreeViewProps } from './TreeView.types';
import { TreeNodeComponent } from './TreeNode';

const defaultInitialData: TreeNode[] = [
  { id: '1', name: 'Root Folder 1', hasChildren: true },
  { id: '2', name: 'Root Folder 2', hasChildren: true },
  { id: '3', name: 'Root File', hasChildren: false },
];

export const TreeView: React.FC<TreeViewProps> = ({ 
  initialData = defaultInitialData 
}) => {
  const [treeData, setTreeData] = useState<TreeNode[]>(initialData);

  const handleUpdateNode = (nodeId: string, updatedNode: TreeNode) => {
    const updateTree = (nodes: TreeNode[]): TreeNode[] => {
      return nodes.map((node) => {
        if (node.id === nodeId) {
          return updatedNode;
        }
        if (node.children) {
          return { ...node, children: updateTree(node.children) };
        }
        return node;
      });
    };
    setTreeData(updateTree(treeData));
  };

  const handleDeleteNode = (nodeId: string) => {
    const deleteFromTree = (nodes: TreeNode[]): TreeNode[] => {
      return nodes.filter((node) => {
        if (node.id === nodeId) return false;
        if (node.children) {
          node.children = deleteFromTree(node.children);
        }
        return true;
      });
    };
    setTreeData(deleteFromTree(treeData));
  };

  const handleAddRoot = () => {
    const newRoot: TreeNode = {
      id: `root-${Date.now()}`,
      name: 'New Root Node',
      hasChildren: false,
    };
    setTreeData([...treeData, newRoot]);
  };

  const findNode = (nodes: TreeNode[], nodeId: string): TreeNode | null => {
    for (const node of nodes) {
      if (node.id === nodeId) return node;
      if (node.children) {
        const found = findNode(node.children, nodeId);
        if (found) return found;
      }
    }
    return null;
  };

  const removeNode = (nodes: TreeNode[], nodeId: string): { tree: TreeNode[], removed: TreeNode | null } => {
    let removedNode: TreeNode | null = null;
    
    const newTree = nodes.filter((node) => {
      if (node.id === nodeId) {
        removedNode = node;
        return false;
      }
      if (node.children) {
        const result = removeNode(node.children, nodeId);
        node.children = result.tree;
        if (result.removed) removedNode = result.removed;
      }
      return true;
    });
    
    return { tree: newTree, removed: removedNode };
  };

  const addNodeToParent = (nodes: TreeNode[], targetId: string, nodeToAdd: TreeNode): TreeNode[] => {
    return nodes.map((node) => {
      if (node.id === targetId) {
        const children = node.children || [];
        return {
          ...node,
          children: [...children, nodeToAdd],
          hasChildren: true,
          isExpanded: true,
        };
      }
      if (node.children) {
        return { ...node, children: addNodeToParent(node.children, targetId, nodeToAdd) };
      }
      return node;
    });
  };

  const handleDragAndDrop = (draggedId: string, targetId: string) => {
    if (draggedId === targetId) return;

    const isDescendant = (parentId: string, childId: string, nodes: TreeNode[]): boolean => {
      const parent = findNode(nodes, parentId);
      if (!parent || !parent.children) return false;
      
      for (const child of parent.children) {
        if (child.id === childId) return true;
        if (isDescendant(child.id, childId, nodes)) return true;
      }
      return false;
    };

    if (isDescendant(draggedId, targetId, treeData)) {
      alert("Cannot move a parent node into its own child!");
      return;
    }

    const { tree: treeAfterRemoval, removed } = removeNode(treeData, draggedId);
    if (!removed) return;

    const finalTree = addNodeToParent(treeAfterRemoval, targetId, removed);
    setTreeData(finalTree);
  };

  return (
    <div style={{ 
      padding: '24px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      backgroundColor: '#f9fafb',
      minHeight: '100vh',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ 
          marginBottom: '24px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <FolderTree size={28} style={{ color: '#3b82f6' }} />
            <h1 style={{ 
              margin: 0, 
              fontSize: '24px', 
              fontWeight: '600',
              color: '#1f2937',
            }}>
              Tree View
            </h1>
          </div>
          <button
            onClick={handleAddRoot}
            style={{
              padding: '10px 16px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'background-color 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#2563eb';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#3b82f6';
            }}
          >
            <Plus size={18} />
            Add Node
          </button>
        </div>

        {/* Tree Table */}
        <div
          style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            overflow: 'hidden',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          }}
        >
          {/* Table Header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '40px 1fr 200px',
              backgroundColor: '#f9fafb',
              borderBottom: '1px solid #e5e7eb',
              padding: '12px 0',
              fontWeight: '600',
              fontSize: '13px',
              color: '#6b7280',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            <div style={{ paddingLeft: '12px' }}></div>
            <div style={{ paddingLeft: '16px' }}>Name</div>
            <div style={{ paddingRight: '12px', textAlign: 'right' }}>Actions</div>
          </div>

          {/* Tree Rows */}
          <div>
            {treeData.map((node) => (
              <TreeNodeComponent
                key={node.id}
                node={node}
                level={0}
                onUpdate={(updatedNode) => handleUpdateNode(node.id, updatedNode)}
                onDelete={handleDeleteNode}
                onDragDrop={handleDragAndDrop}
              />
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div style={{ 
          marginTop: '24px', 
          padding: '16px',
          backgroundColor: 'white',
          borderRadius: '8px',
          border: '1px solid #e5e7eb',
          fontSize: '13px',
          color: '#6b7280',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div>
              <strong style={{ color: '#1f2937' }}>Expand/Collapse:</strong> Click chevron icons
            </div>
            <div>
              <strong style={{ color: '#1f2937' }}>Edit:</strong> Double-click name or use edit button
            </div>
            <div>
              <strong style={{ color: '#1f2937' }}>Drag & Drop:</strong> Reorganize tree structure
            </div>
            <div>
              <strong style={{ color: '#1f2937' }}>Lazy Load:</strong> Children load on expand
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};