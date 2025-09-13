package labo.backend.repository;


import labo.backend.entities.DCU;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DCURepository extends JpaRepository<DCU, Long> {
}
