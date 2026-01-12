import React, { useState } from "react";
import type { Column, Card, KanbanBoardProps } from "./types";
import { ColumnComponent } from "./Column";
import "./KanbanBoard.css";

const defaultInitialData: Column[] = [
  {
    id: "todo",
    title: "To Do",
    cards: [
      { id: "card-1", title: "Design new landing page", columnId: "todo" },
      { id: "card-2", title: "Review pull requests", columnId: "todo" },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    cards: [
      {
        id: "card-3",
        title: "Implement authentication",
        columnId: "in-progress",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      { id: "card-4", title: "Setup project repository", columnId: "done" },
      { id: "card-5", title: "Create initial wireframes", columnId: "done" },
    ],
  },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  initialData = defaultInitialData,
}) => {
  const [columns, setColumns] = useState<Column[]>(initialData);
  const [draggedCardId, setDraggedCardId] = useState<string | null>(null);

  const handleAddCard = (columnId: string) => {
    const newCard: Card = {
      id: `card-${Date.now()}`,
      title: "New Task",
      columnId,
    };

    setColumns((prevColumns) =>
      prevColumns.map((col) =>
        col.id === columnId ? { ...col, cards: [...col.cards, newCard] } : col
      )
    );
  };

  const handleDeleteCard = (cardId: string) => {
    setColumns((prevColumns) =>
      prevColumns.map((col) => ({
        ...col,
        cards: col.cards.filter((card) => card.id !== cardId),
      }))
    );
  };

  const handleEditCard = (cardId: string, newTitle: string) => {
    setColumns((prevColumns) =>
      prevColumns.map((col) => ({
        ...col,
        cards: col.cards.map((card) =>
          card.id === cardId ? { ...card, title: newTitle } : card
        ),
      }))
    );
  };

  const handleDragStart = (e: React.DragEvent, cardId: string) => {
    setDraggedCardId(cardId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();

    if (!draggedCardId) return;

    setColumns((prevColumns) => {
      // Find the card being dragged
      let draggedCard: Card | null = null;
      const columnsAfterRemoval = prevColumns.map((col) => {
        const card = col.cards.find((c) => c.id === draggedCardId);
        if (card) {
          draggedCard = { ...card, columnId: targetColumnId };
          return {
            ...col,
            cards: col.cards.filter((c) => c.id !== draggedCardId),
          };
        }
        return col;
      });

      // Add card to target column
      if (draggedCard) {
        return columnsAfterRemoval.map((col) =>
          col.id === targetColumnId
            ? { ...col, cards: [...col.cards, draggedCard!] }
            : col
        );
      }

      return columnsAfterRemoval;
    });

    setDraggedCardId(null);
  };

  return (
    <div
      style={{
        padding: "24px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        backgroundColor: "#f9fafb",
        minHeight: "100vh",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "24px" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "28px",
              fontWeight: "700",
              color: "#1f2937",
              marginBottom: "8px",
            }}
          >
            Kanban Board
          </h1>
          <p style={{ margin: 0, fontSize: "14px", color: "#6b7280" }}>
            Drag and drop cards between columns to manage your workflow
          </p>
        </div>

        {/* Board actual data*/}
        <div className="kanban-board-grid">
          {columns.map((column) => (
            <div key={column.id} className="kanban-column">
              <ColumnComponent
                key={column.id}
                column={column}
                onAddCard={handleAddCard}
                onDeleteCard={handleDeleteCard}
                onEditCard={handleEditCard}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
