package com.seyran.taskmanager.exception;

public class TaskNotFoundException extends RuntimeException{
    // Constructor to pass the error message to RuntimeException
    public TaskNotFoundException(String message){
        super(message);
    }
}
