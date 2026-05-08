package com.healthnav.controller;

import com.healthnav.model.ChatMessage;
import com.healthnav.repository.ChatMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/chat")
public class ChatController {

    @Autowired
    private ChatMessageRepository chatMessageRepository;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @GetMapping("/{facilityId}/messages")
    public List<ChatMessage> getChatHistory(@PathVariable UUID facilityId) {
        return chatMessageRepository.findByFacilityIdOrderBySentAtAsc(facilityId);
    }

    @PostMapping("/message")
    public ChatMessage sendMessage(@RequestBody ChatMessage message) {
        message.setSentAt(LocalDateTime.now());
        ChatMessage saved = chatMessageRepository.save(message);
        
        // Push message to WebSocket subscribers
        messagingTemplate.convertAndSend("/topic/chat/" + message.getFacilityId(), saved);
        
        return saved;
    }

    // WebSocket handler for real-time messages
    @MessageMapping("/send/{facilityId}")
    @SendTo("/topic/chat/{facilityId}")
    public ChatMessage handleWebSocketMessage(@DestinationVariable UUID facilityId, ChatMessage message) {
        message.setFacilityId(facilityId);
        message.setSentAt(LocalDateTime.now());
        return chatMessageRepository.save(message);
    }
}
