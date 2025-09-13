package labo.backend.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Entity
@Table(name = "commands")
public class Command {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    private String action; // ex: "RESET", "START", "STOP"

    @NotNull
    private LocalDateTime timestamp = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "counter_id")
    private Counter counter;

    public Command() {}

    public Command(String action, Counter counter) {
        this.action = action;
        this.counter = counter;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    public Counter getCounter() { return counter; }
    public void setCounter(Counter counter) { this.counter = counter; }
}

