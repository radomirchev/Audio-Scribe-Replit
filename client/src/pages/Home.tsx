import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { TranscriptionEditor } from "@/components/TranscriptionEditor";
import { Music4 } from "lucide-react";

export default function Home() {
  const [selectedFileId, setSelectedFileId] = useState<number | null>(null);

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      <Sidebar selectedFileId={selectedFileId} onSelectFile={setSelectedFileId} />
      
      <main className="flex-1 relative">
        {selectedFileId ? (
          <TranscriptionEditor fileId={selectedFileId} />
        ) : (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center text-muted-foreground space-y-6">
            <div className="w-24 h-24 bg-muted/30 rounded-full flex items-center justify-center">
              <Music4 className="w-10 h-10 opacity-50" />
            </div>
            <div className="max-w-sm space-y-2">
              <h2 className="text-2xl font-semibold text-foreground">No file selected</h2>
              <p>Select a file from the sidebar or upload a new audio/video file to get started.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
