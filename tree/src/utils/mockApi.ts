import type { TreeNode } from '../components/TreeView/TreeView.types';

export const mockApiCall = async (nodeId: string): Promise<TreeNode[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Generate random children
  const childCount = Math.floor(Math.random() * 3) + 1;
  return Array.from({ length: childCount }, (_, i) => ({
    id: `${nodeId}-child-${i + 1}`,
    name: `Child Node ${i + 1}`,
    hasChildren: Math.random() > 0.5,
  }));
};