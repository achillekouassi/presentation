package labo.backend.services;

import com.vaadin.flow.server.auth.AnonymousAllowed;
import com.vaadin.hilla.BrowserCallable;
import labo.backend.entities.Counter;
import labo.backend.entities.Tableau;
import labo.backend.repository.CounterRepository;
import labo.backend.repository.TableauRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
@BrowserCallable
@AnonymousAllowed
@Service
@Transactional
public class TableauService {

    private final TableauRepository tableauRepository;
    private final CounterRepository counterRepository;

    public TableauService(TableauRepository tableauRepository, CounterRepository counterRepository) {
        this.tableauRepository = tableauRepository;
        this.counterRepository = counterRepository;
    }

    public List<Tableau> findAll() {
        return tableauRepository.findAll();
    }

    public Optional<Tableau> findById(Long id) {
        return tableauRepository.findById(id);
    }

    public Tableau save(Tableau tableau) {
        return tableauRepository.save(tableau);
    }

    /**
     * Supprime un tableau, dissocie ses compteurs (set tableau à null)
     */
    public void delete(Long id) {
        Optional<Tableau> opt = tableauRepository.findById(id);
        if (opt.isPresent()) {
            Tableau tableau = opt.get();

            for (Counter c : tableau.getCounters()) {
                c.setTableau(null);
                counterRepository.save(c);
            }

            tableauRepository.delete(tableau);
        }
    }
}
