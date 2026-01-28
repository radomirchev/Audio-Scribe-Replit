import { useState, useEffect } from "react";
import { useFile, useTranscribeFile, useUpdateTranscription } from "@/hooks/use-files";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "./StatusBadge";
import { Loader2, Wand2, Save, FileText, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface TranscriptionEditorProps {
  fileId: number;
}

export function TranscriptionEditor({ fileId }: TranscriptionEditorProps) {
  const { data: file, isLoading } = useFile(fileId);
  const transcribe = useTranscribeFile();
  const updateTranscription = useUpdateTranscription();
  
  const [text, setText] = useState("");
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (file?.transcriptionText) {
      setText(file.transcriptionText);
      setHasChanges(false);
    }
  }, [file?.transcriptionText, fileId]); // Reset when switching files

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    setHasChanges(e.target.value !== file?.transcriptionText);
  };

  const handleSave = () => {
    if (file) {
      updateTranscription.mutate(
        { id: file.id, text },
        {
          onSuccess: () => setHasChanges(false),
        }
      );
    }
  };

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin mb-4" />
        <p>Loading file details...</p>
      </div>
    );
  }

  if (!file) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
        <p>File not found</p>
      </div>
    );
  }

  const isPending = file.transcriptionStatus === "pending";
  const isProcessing = file.transcriptionStatus === "processing";
  const isCompleted = file.transcriptionStatus === "completed";

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="p-6 border-b flex items-center justify-between bg-card">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-1">{file.fileName}</h2>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <StatusBadge status={file.transcriptionStatus} />
            <span>{(file.fileSize / 1024 / 1024).toFixed(2)} MB</span>
            <span>•</span>
            <span>{format(new Date(file.createdAt!), "PPP p")}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isPending && (
            <Button
              onClick={() => transcribe.mutate(file.id)}
              disabled={transcribe.isPending}
              className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
            >
              {transcribe.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Starting...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Transcribe File
                </>
              )}
            </Button>
          )}

          {isProcessing && (
            <div className="flex items-center gap-2 text-primary animate-pulse">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="font-medium">Transcribing...</span>
            </div>
          )}

          {isCompleted && hasChanges && (
            <Button
              onClick={handleSave}
              disabled={updateTranscription.isPending}
              className="bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20"
            >
              {updateTranscription.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Save Changes
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {isPending || isProcessing ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto">
            {isProcessing ? (
              <>
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
                  <Loader2 className="relative h-16 w-16 text-primary animate-spin" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Transcribing audio...</h3>
                <p className="text-muted-foreground">
                  Our AI is analyzing your file. This usually takes about 10-20% of the audio duration.
                </p>
              </>
            ) : (
              <>
                <div className="mb-6 p-6 bg-muted/30 rounded-full">
                  <Wand2 className="h-12 w-12 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Ready to Transcribe</h3>
                <p className="text-muted-foreground mb-6">
                  Click the "Transcribe File" button above to start the process.
                </p>
                <Button variant="outline" onClick={() => transcribe.mutate(file.id)}>
                  Start Transcription
                </Button>
              </>
            )}
          </div>
        ) : (
          <Tabs defaultValue="editor" className="h-full flex flex-col">
            <div className="px-6 border-b bg-muted/5">
              <TabsList className="h-12 bg-transparent p-0 gap-6">
                <TabsTrigger
                  value="editor"
                  className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 font-medium"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Editor
                </TabsTrigger>
                <TabsTrigger
                  value="transcript"
                  className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 font-medium"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Read View
                </TabsTrigger>
                <TabsTrigger
                  value="timestamps"
                  className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 font-medium"
                >
                  <Clock className="w-4 h-4 mr-2" />
                  Timestamps
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="editor" className="flex-1 p-0 m-0 data-[state=active]:flex">
              <Textarea
                value={text}
                onChange={handleTextChange}
                className="flex-1 resize-none border-0 focus-visible:ring-0 p-8 text-lg leading-relaxed font-serif rounded-none"
                placeholder="Transcription text will appear here..."
              />
            </TabsContent>

            <TabsContent value="transcript" className="flex-1 p-8 overflow-auto">
              <div className="max-w-3xl mx-auto prose dark:prose-invert">
                {text.split("\n\n").map((para, i) => (
                  <p key={i} className="text-lg leading-relaxed text-foreground/90">
                    {para}
                  </p>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="timestamps" className="flex-1 p-0 overflow-auto">
              <div className="divide-y">
                {file.transcriptionSegments?.map((segment, i) => (
                  <div key={i} className="flex gap-4 p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex-none w-32 font-mono text-sm text-primary font-medium pt-1">
                      {formatTime(segment.start)} - {formatTime(segment.end)}
                    </div>
                    <div className="flex-1 text-foreground/90 leading-relaxed">
                      {segment.text}
                    </div>
                  </div>
                ))}
                {!file.transcriptionSegments?.length && (
                  <div className="p-12 text-center text-muted-foreground">
                    No timestamp data available.
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}
