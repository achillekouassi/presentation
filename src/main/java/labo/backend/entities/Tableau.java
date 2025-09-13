package labo.backend.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "tableaux")
public class Tableau {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull private String name;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "banc_id", nullable = true)
    private Banc banc;

    @OneToMany(mappedBy = "tableau", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<Counter> counters = new ArrayList<>();

    // Constructors
    public Tableau() {}

    public Tableau(String name) {
        this.name = name;
    }

    // Getters & Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Banc getBanc() { return banc; }
    public void setBanc(Banc banc) { this.banc = banc; }

    public List<Counter> getCounters() { return counters; }
    public void setCounters(List<Counter> counters) { this.counters = counters; }
}
