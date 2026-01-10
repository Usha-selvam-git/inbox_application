package com.inbox.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.inbox.model.Message;

@Repository // Data Access Layer // Saves a message to MongoDB
public interface MessageRepository extends MongoRepository<Message, String> { // Interface Inheritance

    // Custom query method to Get all messages sorted by date (newest first)
    List<Message> findAllByOrderByDateDesc();
}