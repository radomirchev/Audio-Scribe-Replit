import type { Express } from "express";
import type { Server } from "http";
import multer from "multer";
import fs from "fs";
import path from "path";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { openai } from "./replit_integrations/audio/client";
import { toFile } from "openai";

// Ensure uploads directory exists
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

const upload = multer({ 
  dest: "uploads/",
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // -- Files API --

  app.get(api.files.list.path, async (req, res) => {
    const files = await storage.getFiles();
    res.json(files);
  });

  app.get(api.files.get.path, async (req, res) => {
    const file = await storage.getFile(Number(req.params.id));
    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }
    res.json(file);
  });

  app.post(api.files.upload.path, upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const fileRecord = await storage.createFile({
        fileName: req.file.originalname,
        fileSize: req.file.size,
        mimeType: req.file.mimetype,
        // We store the path in a way we can retrieve it later, but for now 
        // the storage layer only stores metadata. We assume file is at uploads/filename 
        // or actually uploads/req.file.filename (multer generates a hash)
      });
      
      // We need to persist the relationship between DB ID and filesystem path.
      // Since our schema doesn't have a 'path' column, we can rename the file 
      // to the ID or keep a map. 
      // Better yet, let's rename the file to include the ID or just use the ID.
      // Or we can add a 'path' column to the schema.
      // For now, let's just rename it to `uploads/${fileRecord.id}` to be safe and simple.
      const newPath = path.join("uploads", String(fileRecord.id));
      fs.renameSync(req.file.path, newPath);

      // Auto-start transcription? The user didn't explicitly say auto, but usually yes.
      // For now, let's leave it manual via the transcribe endpoint as per my plan.
      
      res.status(201).json(fileRecord);
    } catch (err) {
      console.error("Upload error:", err);
      res.status(500).json({ message: "Upload failed" });
    }
  });

  app.delete(api.files.delete.path, async (req, res) => {
    const id = Number(req.params.id);
    const file = await storage.getFile(id);
    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    await storage.deleteFile(id);
    
    // Delete from disk
    const filePath = path.join("uploads", String(id));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    res.status(204).send();
  });

  app.post(api.files.transcribe.path, async (req, res) => {
    const id = Number(req.params.id);
    const file = await storage.getFile(id);
    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    // Update status to processing
    await storage.updateFile(id, { transcriptionStatus: "processing" });

    // Process in background (but for this demo/MVP we might just await it or not)
    // If we await, the request might timeout. Better to fire and forget or use a job queue.
    // Given the constraints, I'll await it but user might see a delay. 
    // Actually, `gpt-4o-mini-transcribe` is fast.
    
    try {
      const filePath = path.join("uploads", String(id));
      if (!fs.existsSync(filePath)) {
        throw new Error("File not found on disk");
      }

      // We need to pass the file with original extension for OpenAI to detect format, 
      // or rely on ensureCompatibleFormat.
      // The OpenAI `toFile` helper is useful.
      // We can rename the temp file to have the extension or pass metadata.
      // Let's copy it to a temp file with extension.
      const extension = file.fileName.split('.').pop() || "wav"; // Default to wav if unknown
      const tempPath = path.join("uploads", `${id}.${extension}`);
      fs.copyFileSync(filePath, tempPath);
      
      const fileStream = fs.createReadStream(tempPath);
      
      const response = await openai.audio.transcriptions.create({
        file: await toFile(fileStream, file.fileName),
        model: "gpt-4o-mini-transcribe",
        response_format: "verbose_json",
        timestamp_granularities: ["segment"] 
      });

      // Cleanup temp file
      fs.unlinkSync(tempPath);

      await storage.updateFile(id, {
        transcriptionStatus: "completed",
        transcriptionText: response.text,
        transcriptionSegments: response.segments as any // Cast to any or match type
      });
      
      const updatedFile = await storage.getFile(id);
      res.json(updatedFile);

    } catch (error) {
      console.error("Transcription error:", error);
      await storage.updateFile(id, { transcriptionStatus: "failed" });
      res.status(500).json({ message: "Transcription failed" });
    }
  });

  app.patch(api.files.updateTranscription.path, async (req, res) => {
    const id = Number(req.params.id);
    const { text } = req.body;
    
    const file = await storage.getFile(id);
    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    const updated = await storage.updateFile(id, { transcriptionText: text });
    res.json(updated);
  });

  return httpServer;
}
