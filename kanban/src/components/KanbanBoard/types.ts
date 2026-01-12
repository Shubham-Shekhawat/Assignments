export interface Card {
  id: string;
  title: string;
  columnId: string;
}

export interface Column {
  id: string;
  title: string;
  cards: Card[];
}

export interface CardComponentProps {
  card: Card;
  onDelete: (cardId: string) => void;
  onEdit: (cardId: string, newTitle: string) => void;
  onDragStart: (e: React.DragEvent, cardId: string) => void;
}

export interface ColumnComponentProps {
  column: Column;
  onAddCard: (columnId: string) => void;
  onDeleteCard: (cardId: string) => void;
  onEditCard: (cardId: string, newTitle: string) => void;
  onDragStart: (e: React.DragEvent, cardId: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, columnId: string) => void;
}

export interface KanbanBoardProps {
  initialData?: Column[];
}