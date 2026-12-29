package fr.lunayr.lockstep.api;

import fr.lunayr.lockstep.domain.Project;
import fr.lunayr.lockstep.domain.ProjectStatus;
import java.time.Instant;
import java.util.UUID;

public record ProjectResponse(
    UUID id,
    String name,
    ProjectStatus status,
    Instant createdAt
) {
    public static ProjectResponse from(Project project) {
        return new ProjectResponse(
            project.getId(),
            project.getName(),
            project.getStatus(),
            project.getCreatedAt()
        );
    }
}
