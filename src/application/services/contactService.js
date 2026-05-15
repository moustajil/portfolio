/**
 * Application Layer - Contact Service
 * ===================================
 * Business logic for contact message handling
 * Works directly with local storage (no API calls)
 */

/**
 * Contact Service
 * Handles all contact-related operations
 */
class ContactService {
    constructor() {
        this.messageHistory = [];
        this.maxHistorySize = 50;
    }

    /**
     * Submit contact message
     */
    async submitContactMessage(name, email, subject, message) {
        try {
            // Create contact message
            const contactMessage = new ContactMessage(name, email, subject, message);

            // Validate message
            const validation = contactMessage.validate();
            if (!validation.isValid) {
                return Result.failure('Validation failed', validation.errors);
            }

            // Store in history
            this.addToHistory(contactMessage);

            return Result.success(
                contactMessage.toJSON(),
                'Message submitted successfully. Thank you for reaching out!'
            );
        } catch (error) {
            console.error('ContactService: Error submitting message', error);
            return Result.failure('Failed to submit message', [error.message]);
        }
    }

    /**
     * Validate contact message
     */
    validateContactMessage(name, email, subject, message) {
        try {
            const contactMessage = new ContactMessage(name, email, subject, message);
            const validation = contactMessage.validate();

            if (validation.isValid) {
                return Result.success(true, 'Validation passed');
            } else {
                return Result.failure('Validation failed', validation.errors);
            }
        } catch (error) {
            console.error('ContactService: Validation error', error);
            return Result.failure('Validation error', [error.message]);
        }
    }

    /**
     * Get message history
     */
    getMessageHistory() {
        return Result.success(this.messageHistory, 'Retrieved message history');
    }

    /**
     * Get message by ID
     */
    getMessageById(messageId) {
        const message = this.messageHistory.find(m => m.id === messageId);
        
        if (!message) {
            return Result.failure(`Message with ID ${messageId} not found`);
        }

        return Result.success(message.toJSON(), 'Message retrieved');
    }

    /**
     * Get recent messages
     */
    getRecentMessages(limit = 10) {
        const recent = this.messageHistory
            .sort((a, b) => b.createdAt - a.createdAt)
            .slice(0, limit);

        return Result.success(
            recent.map(m => m.toJSON()),
            `Retrieved ${recent.length} recent messages`
        );
    }

    /**
     * Get message statistics
     */
    getMessageStats() {
        const stats = {
            totalMessages: this.messageHistory.length,
            messagesThisWeek: this.countMessagesInPeriod(7),
            messagesThisMonth: this.countMessagesInPeriod(30),
            averageMessageLength: this.calculateAverageMessageLength(),
            mostCommonSubject: this.getMostCommonSubject(),
            responseRequired: this.messageHistory.filter(m => !m.isResponded).length
        };

        return Result.success(stats, 'Message statistics retrieved');
    }

    /**
     * Clear message history
     */
    clearMessageHistory() {
        const count = this.messageHistory.length;
        this.messageHistory = [];
        return Result.success({ cleared: count }, 'Message history cleared');
    }

    /**
     * Export messages as JSON
     */
    exportMessagesAsJSON() {
        const exported = this.messageHistory.map(m => m.toJSON());
        return Result.success(exported, 'Messages exported');
    }

    /**
     * Add message to history
     * @private
     */
    addToHistory(contactMessage) {
        this.messageHistory.push(contactMessage);
        
        // Keep history within size limit
        if (this.messageHistory.length > this.maxHistorySize) {
            this.messageHistory = this.messageHistory.slice(-this.maxHistorySize);
        }
    }

    /**
     * Count messages in period (days)
     * @private
     */
    countMessagesInPeriod(days) {
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        
        return this.messageHistory.filter(m => m.createdAt > cutoffDate).length;
    }

    /**
     * Calculate average message length
     * @private
     */
    calculateAverageMessageLength() {
        if (this.messageHistory.length === 0) return 0;
        
        const totalLength = this.messageHistory.reduce((sum, m) => sum + m.message.length, 0);
        return Math.round(totalLength / this.messageHistory.length);
    }

    /**
     * Get most common subject
     * @private
     */
    getMostCommonSubject() {
        if (this.messageHistory.length === 0) return null;

        const subjects = {};
        this.messageHistory.forEach(m => {
            subjects[m.subject] = (subjects[m.subject] || 0) + 1;
        });

        return Object.keys(subjects).reduce((a, b) => 
            subjects[a] > subjects[b] ? a : b
        );
    }
}

// Create and export singleton instance
const contactService = new ContactService();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ContactService,
        contactService
    };
}
