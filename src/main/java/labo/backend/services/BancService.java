package labo.backend.services;

import com.vaadin.flow.server.auth.AnonymousAllowed;
import com.vaadin.hilla.BrowserCallable;
import labo.backend.entities.Banc;
import labo.backend.repository.BancRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
@BrowserCallable
@AnonymousAllowed
@Service
@Transactional
public class BancService {

    private final BancRepository bancRepository;

    public BancService(BancRepository bancRepository) {
        this.bancRepository = bancRepository;
    }

    public List<Banc> findAll() {
        return bancRepository.findAll();
    }

    public Optional<Banc> findById(Long id) {
        return bancRepository.findById(id);
    }

    public Banc save(Banc banc) {
        return bancRepository.save(banc);
    }

    public void delete(Long id) {
        bancRepository.deleteById(id);
    }
}
