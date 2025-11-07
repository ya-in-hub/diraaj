// Database configuration for static export
// For production, you'll need to use an external database

export const dbConfig = {
  // For development with local SQLite
  development: {
    url: process.env.DATABASE_URL || "file:./dev.db",
  },
  // For production with external database
  production: {
    url: process.env.DATABASE_URL,
  }
};