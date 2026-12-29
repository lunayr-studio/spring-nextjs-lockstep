/**
 * Generated OpenAPI schema types placeholder.
 * Overwrite directly against a running backend via: npm run sync:api
 */

export interface components {
  schemas: {
    ProjectResponse: {
      id: string;
      name: string;
      status: "DISCOVERY" | "IN_DELIVERY" | "LIVE";
      createdAt: string;
    };
    CreateProjectRequest: {
      name: string;
      status: "DISCOVERY" | "IN_DELIVERY" | "LIVE";
    };
  };
}
