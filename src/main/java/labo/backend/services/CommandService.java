package labo.backend.services;


import com.vaadin.flow.server.auth.AnonymousAllowed;
import com.vaadin.hilla.BrowserCallable;
import labo.backend.entities.Counter;
import labo.backend.entities.Command;
import labo.backend.repository.CommandRepository;
import labo.backend.repository.CounterRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
@BrowserCallable
@AnonymousAllowed
@Service
@Transactional
public class CommandService {

    private final CounterRepository counterRepository;
    private final CommandRepository commandRepository;

    public CommandService(CounterRepository counterRepository, CommandRepository commandRepository) {
        this.counterRepository = counterRepository;
        this.commandRepository = commandRepository;
    }

    /**
     * Envoyer une commande à un seul compteur
     */
    public Command sendCommandToCounter(Long counterId, String action) {
        Counter counter = counterRepository.findById(counterId)
                .orElseThrow(() -> new RuntimeException("Counter not found"));
        if (!counter.getIsActive()) {
            throw new RuntimeException("Counter is not active");
        }

        // Ici tu peux appeler le Raspberry pour envoyer la commande
        // simulateSend(counter, action);

        Command command = new Command(action, counter);
        return commandRepository.save(command);
    }

    /**
     * Envoyer une commande à plusieurs compteurs
     */
    public List<Command> sendCommandToCounters(List<Long> counterIds, String action) {
        return counterIds.stream()
                .map(id -> sendCommandToCounter(id, action))
                .toList();
    }

    // Méthode simulée d'envoi (à remplacer par appel réseau réel)
    private void simulateSend(Counter counter, String action) {
        System.out.println("Sending command " + action + " to counter " + counter.getId());
    }
}
