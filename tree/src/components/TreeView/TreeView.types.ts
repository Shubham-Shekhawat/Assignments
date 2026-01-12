export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  hasChildren?: boolean;
  isExpanded?: boolean;
  isLoading?: boolean;
}

export interface TreeNodeProps {
  node: TreeNode;
  onUpdate: (updatedNode: TreeNode) => void;
  onDelete: (nodeId: string) => void;
  onDragDrop: (draggedId: string, targetId: string) => void;
  level: number;
}

export interface TreeViewProps {
  initialData?: TreeNode[];
}