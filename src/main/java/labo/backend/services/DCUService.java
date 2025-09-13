package labo.backend.services;

import com.vaadin.flow.server.auth.AnonymousAllowed;
import com.vaadin.hilla.BrowserCallable;
import labo.backend.entities.DCU;
import labo.backend.repository.DCURepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
@BrowserCallable
@AnonymousAllowed
@Service
@Transactional
public class DCUService {

    private final DCURepository dcuRepository;

    public DCUService(DCURepository dcuRepository) {
        this.dcuRepository = dcuRepository;
    }

    public List<DCU> findAll() {
        return dcuRepository.findAll();
    }

    public DCU save(DCU dcu) {
        return dcuRepository.save(dcu);
    }

    public void delete(Long id) {
        dcuRepository.deleteById(id);
    }
}
