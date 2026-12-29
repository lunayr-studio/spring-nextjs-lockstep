package fr.lunayr.lockstep.api;

import fr.lunayr.lockstep.domain.ProjectStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateProjectRequest(
    @NotBlank @Size(max = 120) String name,
    @NotNull ProjectStatus status
) {
}
