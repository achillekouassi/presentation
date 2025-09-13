package labo.backend.repository;


import labo.backend.entities.Raspberry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RaspberryRepository extends JpaRepository<Raspberry, Long> {
}
