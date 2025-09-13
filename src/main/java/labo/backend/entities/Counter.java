package labo.backend.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "counters")
public class Counter {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull private Integer value;
    @NotNull private Boolean isActive;
    @NotNull private String type;  // "electrique" ou "eau"

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tableau_id", nullable = true)
    private Tableau tableau;

    public Counter() {}

    public Counter(Integer value, Boolean isActive, String type) {
        this.value = value;
        this.isActive = isActive;
        this.type = type;
    }

    // Getters & Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Integer getValue() { return value; }
    public void setValue(Integer value) { this.value = value; }

    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public Tableau getTableau() { return tableau; }
    public void setTableau(Tableau tableau) { this.tableau = tableau; }
}
