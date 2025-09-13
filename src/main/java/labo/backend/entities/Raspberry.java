package labo.backend.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "raspberries")
public class Raspberry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull private String name;
    @NotNull private Boolean isOnline;

    // Pas de relation vers Banc pour éviter cycle et garder indépendance

    public Raspberry() {}

    public Raspberry(String name, Boolean isOnline) {
        this.name = name;
        this.isOnline = isOnline;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Boolean getIsOnline() { return isOnline; }
    public void setIsOnline(Boolean isOnline) { this.isOnline = isOnline; }
}
