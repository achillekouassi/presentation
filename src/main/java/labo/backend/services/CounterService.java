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
@BrowserCallable
@AnonymousAllowed
@Service
@Transactional
public class CounterService {

    private final CounterRepository counterRepository;
    private final TableauRepository tableauRepository;

    public CounterService(CounterRepository counterRepository, TableauRepository tableauRepository) {
        this.counterRepository = counterRepository;
        this.tableauRepository = tableauRepository;
    }

    public List<Counter> findAll() {
        return counterRepository.findAll();
    }

    public Counter save(Counter counter) {
        return counterRepository.save(counter);
    }

    public void delete(Long id) {
        counterRepository.deleteById(id);
    }

    /**
     * Associer un compteur à un tableau (max 9 compteurs par tableau)
     */
    public Counter addCounterToTableau(Long tableauId, Counter counter) {
        Tableau tableau = tableauRepository.findById(tableauId)
                .orElseThrow(() -> new RuntimeException("Tableau not found"));
        if (tableau.getCounters().size() >= 9) {
            throw new RuntimeException("Maximum 9 counters per tableau");
        }
        counter.setTableau(tableau);
        return counterRepository.save(counter);
    }

    /**
     * Retirer un compteur d'un tableau (set tableau à null)
     */
    public void removeCounterFromTableau(Long counterId) {
        Counter counter = counterRepository.findById(counterId)
                .orElseThrow(() -> new RuntimeException("Counter not found"));
        counter.setTableau(null);
        counterRepository.save(counter);
    }
}
