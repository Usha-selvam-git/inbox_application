package com.inbox.model;

import java.util.Date;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.fasterxml.jackson.annotation.JsonFormat;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Document(collection = "messages")
public class Message {

    @Id
    private String id;

    @NotBlank(message = "Subject is required")
    @Size(max = 40, message = "Subject must not exceed 40 characters")
    private String subject;

    @NotBlank(message = "Text is required")
    private String text;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", timezone = "UTC")
    private Date date;

    public Message() {
    } // to create an empty object

    public Message(String id, String subject, String text, Date date) { // to load an existing message
        this.id = id;
        this.subject = subject;
        this.text = text;
        this.date = date;
    }

    // to create a new message without id
    public Message(String subject, String text, Date date) {
        this.subject = subject;
        this.text = text;
        this.date = date;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    @Override
    public String toString() { // to print the object to your console
        return "Message{" +
                "id='" + id + '\'' +
                ", subject='" + subject + '\'' +
                ", text='" + text + '\'' +
                ", date=" + date +
                '}';
    }
}