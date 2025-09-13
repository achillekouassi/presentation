package labo.backend.repository;


import labo.backend.entities.Banc;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BancRepository extends JpaRepository<Banc, Long> {
}
