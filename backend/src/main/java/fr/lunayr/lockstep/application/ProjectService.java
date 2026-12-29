package fr.lunayr.lockstep.application;

import fr.lunayr.lockstep.domain.Project;
import fr.lunayr.lockstep.domain.ProjectStatus;
import fr.lunayr.lockstep.infrastructure.ProjectRepository;
import java.time.Instant;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProjectService {

    private final ProjectRepository repository;

    public ProjectService(ProjectRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<Project> listAll() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    @Transactional
    public Project create(String name, ProjectStatus status) {
        Project project = new Project(UUID.randomUUID(), name.trim(), status, Instant.now());
        return repository.save(project);
    }
}
