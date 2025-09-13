package labo.backend.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "bancs")
public class Banc {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull private String name;
    @NotNull private Boolean isOnline;

    @OneToOne(fetch = FetchType.EAGER, cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "raspberry_id", unique = true)
    private Raspberry raspberry;

    @OneToOne(fetch = FetchType.EAGER, cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "dcu_id", unique = true)
    private DCU dcu;

    @OneToMany(mappedBy = "banc", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<Tableau> tableaux = new ArrayList<>();

    // Constructors
    public Banc() {}

    public Banc(String name, Boolean isOnline) {
        this.name = name;
        this.isOnline = isOnline;
    }

    // Getters and Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Boolean getIsOnline() { return isOnline; }
    public void setIsOnline(Boolean isOnline) { this.isOnline = isOnline; }

    public Raspberry getRaspberry() { return raspberry; }
    public void setRaspberry(Raspberry raspberry) { this.raspberry = raspberry; }

    public DCU getDcu() { return dcu; }
    public void setDcu(DCU dcu) { this.dcu = dcu; }

    public List<Tableau> getTableaux() { return tableaux; }
    public void setTableaux(List<Tableau> tableaux) { this.tableaux = tableaux; }
}
