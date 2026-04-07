package com.seyran.taskmanager.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity //“Bu sınıf sıradan bir Java class değil. Veritabanındaki bir tabloya karşılık gelecek.”
@Table(name = "tasks") //database tablo adı: tasks
@Getter
@Setter
public class Task {

    @Id //Bu alan primary key.
    @GeneratedValue(strategy = GenerationType.IDENTITY) //Veritabanı otomatik üretecek.
    private Long id;

    private String title;

    private String description;

    private String status;

    private LocalDateTime createdAt;
}