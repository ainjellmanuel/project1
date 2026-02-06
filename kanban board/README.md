# Drag & Drop Kanban Board

A fully interactive Kanban board built with vanilla HTML, CSS, and JavaScript. Features drag-and-drop functionality, card management, and localStorage persistence.

## Features

- **Drag & Drop**: Seamlessly drag cards between columns (To Do, In Progress, Done)
- **Card Management**: Add, edit, and delete cards with a modal interface
- **Persistent Storage**: All data is saved to localStorage and persists across sessions
- **Responsive Design**: Works on desktop and mobile devices
- **Sample Data**: Comes pre-loaded with sample cards for demonstration
- **Real-time Updates**: Card counts update automatically as you move, add, or delete cards
- **Minimalist UI**: Clean, warm white and black design with icon-based actions

## Project Structure

```
project1/
├── index.html          # Main Kanban board interface
├── styles.css          # All styling and animations
├── script.js           # Core functionality and state management
├── test.html           # Comprehensive test suite
└── README.md           # Project documentation
```

## Getting Started

### Running the Application

1. Open `index.html` in a web browser
2. Start dragging cards between columns
3. Click "Add Card" to create new cards
4. Use Edit/Delete buttons on each card for management

### Running Tests

1. Open `test.html` in a web browser
2. Click "Run All Tests" button
3. View test results organized by category:
   - State Management Tests
   - LocalStorage Tests
   - Drag and Drop API Tests

## Usage

### Adding a Card

1. Click the "+ Add Card" button in any column
2. Enter a title (required) and description (optional)
3. Click "Save"

### Editing a Card

1. Click the "Edit" button on any card
2. Modify the title or description
3. Click "Save"

### Deleting a Card

1. Click the "Delete" button on any card
2. Confirm the deletion in the dialog

### Moving Cards

1. Click and hold on any card
2. Drag it to a different column
3. Release to drop it in the new column

## Technical Details

### State Management

The application uses a centralized `KanbanBoard` class that manages all state:

- Cards are organized by column (todo, in-progress, done)
- Each card has a unique ID, title, and description
- State changes trigger localStorage updates automatically

### LocalStorage Schema

```javascript
{
  "todo": [
    { "id": "card_123", "title": "Task", "description": "Details" }
  ],
  "in-progress": [...],
  "done": [...]
}
```

### Drag and Drop API

The application uses the HTML5 Drag and Drop API:

- `dragstart`: Stores card ID and source column in DataTransfer
- `dragover`: Allows dropping by preventing default
- `dragenter/dragleave`: Visual feedback when hovering over columns
- `drop`: Moves card to target column and updates state

### Browser Compatibility

- Chrome/Edge: ✓ Full support
- Firefox: ✓ Full support
- Safari: ✓ Full support
- Mobile browsers: ✓ Touch events supported

## Testing

The test suite covers three main areas:

### State Management Tests (6 tests)
- Initialization with empty state
- Adding cards to columns
- Updating card content
- Deleting cards
- Moving cards between columns
- Unique ID generation

### LocalStorage Tests (4 tests)
- Persisting data to localStorage
- Loading data from localStorage
- Updating localStorage on operations
- Handling empty localStorage

### Drag and Drop API Tests (6 tests)
- DataTransfer properties
- Storing and retrieving data
- Multiple data types
- DragEvent construction
- Drag and drop workflow simulation
- Draggable attribute

## API Reference

### KanbanBoard Class

```javascript
// Initialize
const board = new KanbanBoard();

// Add a card
board.addCard(column, title, description);

// Update a card
board.updateCard(cardId, column, title, description);

// Delete a card
board.deleteCard(cardId, column);

// Move a card
board.moveCard(cardId, fromColumn, toColumn);

// Get current state
const state = board.getState();

// Set state
board.setState(newState);

// Clear all data
board.clearAllData();
```

## Future Enhancements

Potential improvements for the project:

- Card priority levels with color coding
- Due dates and reminders
- Card tags/labels
- Search and filter functionality
- Multiple boards
- User authentication
- Backend integration
- Card comments and attachments
- Activity history/audit log
- Keyboard shortcuts
- Dark mode toggle

## License

This is a demonstration project for educational purposes.