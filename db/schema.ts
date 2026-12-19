import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const projectDrafts = sqliteTable("project_drafts", {
  id: text("id").primaryKey(),
  editTokenHash: text("edit_token_hash").notNull(),
  category: text("category").notNull(),
  language: text("language").notNull(),
  data: text("data").notNull(),
  status: text("status").notNull().default("draft"),
  createdAt: integer("created_at").notNull(),
  updatedAt: integer("updated_at").notNull(),
  submittedAt: integer("submitted_at"),
}, (table) => [index("project_drafts_status_idx").on(table.status), index("project_drafts_updated_idx").on(table.updatedAt)]);

export const projectFiles = sqliteTable("project_files", {
  id: text("id").primaryKey(),
  draftId: text("draft_id").notNull(),
  downloadTokenHash: text("download_token_hash").notNull(),
  storageKey: text("storage_key").notNull(),
  originalName: text("original_name").notNull(),
  contentType: text("content_type").notNull(),
  size: integer("size").notNull(),
  createdAt: integer("created_at").notNull(),
}, (table) => [index("project_files_draft_idx").on(table.draftId)]);
