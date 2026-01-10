package com.inbox.service;

import java.util.Date;
import java.util.List;

import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import com.inbox.model.Message;
import com.inbox.repository.MessageRepository;

@Service // Business Logic
public class MessageService {

    private final MessageRepository messageRepository;

    // @Autowired annotation optional for single-constructor classes
    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    // Get all messages sorted by date (newest first)
    public List<Message> getAllMessages() {
        return messageRepository.findAllByOrderByDateDesc();
    }

    public Message getMessageById(@NonNull String id) {
        return messageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Message not found with id: " + id)); // throws a specific error
    }

    public Message createMessage(Message message) {
        // Validate input
        if (message == null) {
            throw new IllegalArgumentException("Message cannot be null");
        }

        if (message.getSubject() == null || message.getSubject().trim().isEmpty()) {
            throw new IllegalArgumentException("Subject cannot be empty");
        }

        if (message.getText() == null || message.getText().trim().isEmpty()) {
            throw new IllegalArgumentException("Text cannot be empty");
        }

        message.setSubject(message.getSubject().trim());
        message.setText(message.getText().trim());
        message.setDate(new Date());

        return messageRepository.save(message);
    }

    public void deleteMessage(@NonNull String id) {
        // Safe Delete operation
        if (!messageRepository.existsById(id)) {
            throw new RuntimeException("Message not found with id: " + id);
        }

        messageRepository.deleteById(id);
    }
}