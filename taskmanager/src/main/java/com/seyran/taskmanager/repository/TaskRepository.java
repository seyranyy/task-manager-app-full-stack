package com.seyran.taskmanager.repository;
 import com.seyran.taskmanager.entity.Task;
 import org.springframework.data.jpa.repository.JpaRepository;


public interface TaskRepository extends JpaRepository<Task, Long> {
}