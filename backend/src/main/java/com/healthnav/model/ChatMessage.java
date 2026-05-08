package com.healthnav.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "chat_messages")
@Data
public class ChatMessage {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID facilityId;

    @Enumerated(EnumType.STRING)
    private SenderRole senderRole;

    private String senderName = "Patient";

    @Column(columnDefinition = "TEXT", nullable = false)
    private String message;

    private Boolean isRead = false;

    private LocalDateTime sentAt = LocalDateTime.now();

    public enum SenderRole {
        PATIENT, STAFF
    }
}
