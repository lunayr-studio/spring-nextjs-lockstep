package fr.lunayr.lockstep.infrastructure;

import fr.lunayr.lockstep.domain.Project;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectRepository extends JpaRepository<Project, UUID> {
}
