package com.dashboard.repository;

import com.dashboard.model.Poll;
import com.dashboard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PollRepository extends JpaRepository<Poll, Long> {
    
    List<Poll> findByCreator(User creator);
    
    List<Poll> findByActive(boolean active);
    
    List<Poll> findByActiveOrderByCreatedAtDesc(boolean active);
} 