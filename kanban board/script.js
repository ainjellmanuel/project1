// State Management
class KanbanBoard {
    constructor() {
        this.cards = this.loadFromLocalStorage();
        this.currentEditingCard = null;
        this.currentColumn = null;
        this.init();
    }

    init() {
        this.renderAllCards();
        this.setupEventListeners();
        this.updateCardCounts();
    }

    // LocalStorage methods
    loadFromLocalStorage() {
        const saved = localStorage.getItem('kanbanCards');
        if (saved) {
            return JSON.parse(saved);
        }
        // Sample data for demonstration
        return {
            'todo': [
                { id: this.generateId(), title: 'Design UI mockups', description: 'Create wireframes and mockups for the new feature' },
                { id: this.generateId(), title: 'Setup project repository', description: 'Initialize git repo and configure build tools' }
            ],
            'in-progress': [
                { id: this.generateId(), title: 'Implement authentication', description: 'Add JWT-based authentication system' }
            ],
            'done': [
                { id: this.generateId(), title: 'Project kickoff meeting', description: 'Discuss requirements with stakeholders' }
            ]
        };
    }

    saveToLocalStorage() {
        localStorage.setItem('kanbanCards', JSON.stringify(this.cards));
    }

    // Card CRUD operations
    generateId() {
        return 'card_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    addCard(column, title, description) {
        const card = {
            id: this.generateId(),
            title: title,
            description: description
        };

        if (!this.cards[column]) {
            this.cards[column] = [];
        }

        this.cards[column].push(card);
        this.saveToLocalStorage();
        this.renderCards(column);
        this.updateCardCounts();
    }

    updateCard(cardId, column, title, description) {
        const card = this.cards[column].find(c => c.id === cardId);
        if (card) {
            card.title = title;
            card.description = description;
            this.saveToLocalStorage();
            this.renderCards(column);
        }
    }

    deleteCard(cardId, column) {
        this.cards[column] = this.cards[column].filter(c => c.id !== cardId);
        this.saveToLocalStorage();
        this.renderCards(column);
        this.updateCardCounts();
    }

    moveCard(cardId, fromColumn, toColumn) {
        const cardIndex = this.cards[fromColumn].findIndex(c => c.id === cardId);
        if (cardIndex !== -1) {
            const card = this.cards[fromColumn].splice(cardIndex, 1)[0];
            if (!this.cards[toColumn]) {
                this.cards[toColumn] = [];
            }
            this.cards[toColumn].push(card);
            this.saveToLocalStorage();
            this.renderCards(fromColumn);
            this.renderCards(toColumn);
            this.updateCardCounts();
        }
    }

    // Rendering methods
    renderCards(column) {
        const container = document.querySelector(`.cards-container[data-column="${column}"]`);
        container.innerHTML = '';

        if (this.cards[column]) {
            this.cards[column].forEach(card => {
                const cardElement = this.createCardElement(card, column);
                container.appendChild(cardElement);
            });
        }
    }

    renderAllCards() {
        ['todo', 'in-progress', 'done'].forEach(column => {
            this.renderCards(column);
        });
    }

    createCardElement(card, column) {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'card';
        cardDiv.draggable = true;
        cardDiv.dataset.cardId = card.id;
        cardDiv.dataset.column = column;

        cardDiv.innerHTML = `
            <div class="card-title">${this.escapeHtml(card.title)}</div>
            <div class="card-description">${this.escapeHtml(card.description)}</div>
            <div class="card-actions">
                <button class="edit-btn" data-card-id="${card.id}" data-column="${column}" title="Edit card" aria-label="Edit"></button>
                <button class="delete-btn" data-card-id="${card.id}" data-column="${column}" title="Delete card" aria-label="Delete"></button>
            </div>
        `;

        // Add drag event listeners
        cardDiv.addEventListener('dragstart', (e) => this.handleDragStart(e));
        cardDiv.addEventListener('dragend', (e) => this.handleDragEnd(e));

        return cardDiv;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    updateCardCounts() {
        ['todo', 'in-progress', 'done'].forEach(column => {
            const count = this.cards[column] ? this.cards[column].length : 0;
            const countElement = document.querySelector(`[data-status="${column}"] .card-count`);
            if (countElement) {
                countElement.textContent = count;
            }
        });
    }

    // Drag and Drop handlers
    handleDragStart(e) {
        e.target.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.target.innerHTML);
        e.dataTransfer.setData('cardId', e.target.dataset.cardId);
        e.dataTransfer.setData('fromColumn', e.target.dataset.column);
    }

    handleDragEnd(e) {
        e.target.classList.remove('dragging');
    }

    handleDragOver(e) {
        if (e.preventDefault) {
            e.preventDefault();
        }
        e.dataTransfer.dropEffect = 'move';
        return false;
    }

    handleDragEnter(e) {
        if (e.target.classList.contains('cards-container')) {
            e.target.classList.add('drag-over');
        }
    }

    handleDragLeave(e) {
        if (e.target.classList.contains('cards-container')) {
            e.target.classList.remove('drag-over');
        }
    }

    handleDrop(e) {
        if (e.stopPropagation) {
            e.stopPropagation();
        }

        const container = e.target.closest('.cards-container');
        if (container) {
            container.classList.remove('drag-over');

            const cardId = e.dataTransfer.getData('cardId');
            const fromColumn = e.dataTransfer.getData('fromColumn');
            const toColumn = container.dataset.column;

            if (fromColumn !== toColumn) {
                this.moveCard(cardId, fromColumn, toColumn);
            }
        }

        return false;
    }

    // Modal methods
    openModal(isEdit = false, cardId = null, column = null) {
        const modal = document.getElementById('cardModal');
        const modalTitle = document.getElementById('modalTitle');
        const titleInput = document.getElementById('cardTitle');
        const descriptionInput = document.getElementById('cardDescription');

        if (isEdit && cardId && column) {
            const card = this.cards[column].find(c => c.id === cardId);
            if (card) {
                modalTitle.textContent = 'Edit Card';
                titleInput.value = card.title;
                descriptionInput.value = card.description;
                this.currentEditingCard = cardId;
                this.currentColumn = column;
            }
        } else {
            modalTitle.textContent = 'Add New Card';
            titleInput.value = '';
            descriptionInput.value = '';
            this.currentEditingCard = null;
            this.currentColumn = column;
        }

        modal.classList.add('active');
        titleInput.focus();
    }

    closeModal() {
        const modal = document.getElementById('cardModal');
        modal.classList.remove('active');
        this.currentEditingCard = null;
        this.currentColumn = null;
    }

    // Event listeners setup
    setupEventListeners() {
        // Add card buttons
        document.querySelectorAll('.add-card-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const column = e.target.dataset.column;
                this.openModal(false, null, column);
            });
        });

        // Modal close button
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        // Cancel button
        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.closeModal();
        });

        // Close modal on outside click
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('cardModal');
            if (e.target === modal) {
                this.closeModal();
            }
        });

        // Form submission
        document.getElementById('cardForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('cardTitle').value.trim();
            const description = document.getElementById('cardDescription').value.trim();

            if (title) {
                if (this.currentEditingCard) {
                    this.updateCard(this.currentEditingCard, this.currentColumn, title, description);
                } else {
                    this.addCard(this.currentColumn, title, description);
                }
                this.closeModal();
            }
        });

        // Drag and drop event listeners for all containers
        document.querySelectorAll('.cards-container').forEach(container => {
            container.addEventListener('dragover', (e) => this.handleDragOver(e));
            container.addEventListener('dragenter', (e) => this.handleDragEnter(e));
            container.addEventListener('dragleave', (e) => this.handleDragLeave(e));
            container.addEventListener('drop', (e) => this.handleDrop(e));
        });

        // Edit and Delete buttons (using event delegation)
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('edit-btn')) {
                const cardId = e.target.dataset.cardId;
                const column = e.target.dataset.column;
                this.openModal(true, cardId, column);
            }

            if (e.target.classList.contains('delete-btn')) {
                const cardId = e.target.dataset.cardId;
                const column = e.target.dataset.column;
                if (confirm('Are you sure you want to delete this card?')) {
                    this.deleteCard(cardId, column);
                }
            }
        });
    }

    // Public API for testing
    getState() {
        return { ...this.cards };
    }

    setState(newState) {
        this.cards = newState;
        this.saveToLocalStorage();
        this.renderAllCards();
        this.updateCardCounts();
    }

    clearAllData() {
        this.cards = { 'todo': [], 'in-progress': [], 'done': [] };
        this.saveToLocalStorage();
        this.renderAllCards();
        this.updateCardCounts();
    }
}

// Initialize the Kanban board
const kanbanBoard = new KanbanBoard();

// Expose to window for testing
window.kanbanBoard = kanbanBoard;