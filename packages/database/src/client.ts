export interface DatabaseClient {
  readonly path: string;
}

export const createDatabaseClient = (path: string): DatabaseClient => {
  // TODO: Initialize Drizzle with better-sqlite3 and run migrations.
  return { path };
};
