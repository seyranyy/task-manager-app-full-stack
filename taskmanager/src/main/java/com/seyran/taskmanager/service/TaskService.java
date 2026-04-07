package com.seyran.taskmanager.service;
import com.seyran.taskmanager.entity.Task;
import com.seyran.taskmanager.exception.TaskNotFoundException;
import com.seyran.taskmanager.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;


@Service
public class TaskService {
    private final TaskRepository taskRepository;
 //Constructor injection
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

// get all tasks
    public List<Task> getAllTasks(){
        return taskRepository.findAll();
    }
//create new tasks
    public Task createTask(Task task){
       task.setCreatedAt(LocalDateTime.now());
       if(task.getStatus() == null || task.getStatus().isBlank()){
           task.setStatus("TODO");
       }
        return taskRepository.save(task);

        }

// get tasks by Id

    public Task getTaskById(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException("Task not found with id: " + id));
    }

// delete by Id
    public void deleteTask(Long id) {
            getTaskById(id);
            taskRepository.deleteById(id);
        }
// update

    public Task updateTask(Long id, Task updatedTask){
        Task existingTask = getTaskById(id);
        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setDescription(updatedTask.getDescription());
        existingTask.setStatus(updatedTask.getStatus());
        return taskRepository.save(existingTask);

    }











    }


