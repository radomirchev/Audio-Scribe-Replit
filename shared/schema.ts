import { pgTable, text, serial, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const files = pgTable("files", {
  id: serial("id").primaryKey(),
  fileName: text("file_name").notNull(),
  fileSize: integer("file_size").notNull(),
  mimeType: text("mime_type").notNull(),
  transcriptionStatus: text("transcription_status").notNull().default("pending"), // pending, processing, completed, failed
  transcriptionText: text("transcription_text"),
  transcriptionSegments: jsonb("transcription_segments"), // Array of { start: number, end: number, text: string }
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFileSchema = createInsertSchema(files).omit({ 
  id: true, 
  createdAt: true,
  transcriptionStatus: true,
  transcriptionText: true,
  transcriptionSegments: true
});

export type File = typeof files.$inferSelect;
export type InsertFile = z.infer<typeof insertFileSchema>;

export type TranscriptionSegment = {
  id: number;
  start: number;
  end: number;
  text: string;
};

export type FileResponse = File & {
  transcriptionSegments?: TranscriptionSegment[] | null;
};
