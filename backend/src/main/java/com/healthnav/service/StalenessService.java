package com.healthnav.service;

import com.healthnav.model.QueueData;
import com.healthnav.repository.QueueDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class StalenessService {

    @Autowired
    private QueueDataRepository queueRepository;

    /**
     * Runs every 5 minutes to check for stale queue data.
     * Logic: If data is older than 120 minutes (2 hours), mark as stale.
     */
    @Scheduled(fixedRate = 300000) // 5 minutes in milliseconds
    @Transactional
    public void checkStaleness() {
        LocalDateTime threshold = LocalDateTime.now().minusMinutes(120);
        
        List<QueueData> allQueueData = queueRepository.findAll();
        for (QueueData queue : allQueueData) {
            if (queue.getSubmittedAt().isBefore(threshold) && !queue.getIsStale()) {
                queue.setIsStale(true);
                queueRepository.save(queue);
                System.out.println("Marked queue data " + queue.getId() + " as stale.");
                
                // In a production app, trigger a push notification to staff here
            }
        }
    }
}
