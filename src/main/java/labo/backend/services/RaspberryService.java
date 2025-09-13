package labo.backend.services;

import com.vaadin.flow.server.auth.AnonymousAllowed;
import com.vaadin.hilla.BrowserCallable;
import labo.backend.entities.Raspberry;
import labo.backend.repository.RaspberryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
@BrowserCallable
@AnonymousAllowed
@Service
@Transactional
public class RaspberryService {

    private final RaspberryRepository raspberryRepository;

    public RaspberryService(RaspberryRepository raspberryRepository) {
        this.raspberryRepository = raspberryRepository;
    }

    public List<Raspberry> findAll() {
        return raspberryRepository.findAll();
    }

    public Raspberry save(Raspberry raspberry) {
        return raspberryRepository.save(raspberry);
    }

    public void delete(Long id) {
        raspberryRepository.deleteById(id);
    }
}
