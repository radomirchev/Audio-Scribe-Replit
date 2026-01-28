import { useFiles, useDeleteFile } from "@/hooks/use-files";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { StatusBadge } from "./StatusBadge";
import { Trash2, FileAudio, FileText, Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { FileUploader } from "./FileUploader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface SidebarProps {
  selectedFileId: number | null;
  onSelectFile: (id: number | null) => void;
}

export function Sidebar({ selectedFileId, onSelectFile }: SidebarProps) {
  const { data: files, isLoading } = useFiles();
  const deleteFile = useDeleteFile();
  const [search, setSearch] = useState("");
  const [fileToDelete, setFileToDelete] = useState<number | null>(null);

  const filteredFiles = files?.filter((f) =>
    f.fileName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-80 border-r bg-muted/10 flex flex-col h-screen">
      <div className="p-4 border-b bg-background/50 backdrop-blur-sm sticky top-0 z-10 space-y-4">
        <div className="flex items-center gap-2 font-bold text-lg text-primary">
          <FileAudio className="w-6 h-6" />
          <span>Transcribe.ai</span>
        </div>
        
        <FileUploader />
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search files..."
            className="pl-9 bg-background"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3 space-y-2">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground text-sm">
              Loading files...
            </div>
          ) : filteredFiles?.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground space-y-2">
              <FileText className="w-8 h-8 mx-auto opacity-20" />
              <p className="text-sm">No files found</p>
            </div>
          ) : (
            filteredFiles?.map((file) => (
              <div
                key={file.id}
                className={cn(
                  "group relative p-3 rounded-lg border transition-all duration-200 cursor-pointer hover:shadow-md",
                  selectedFileId === file.id
                    ? "bg-background border-primary shadow-sm ring-1 ring-primary/20"
                    : "bg-card border-transparent hover:bg-background hover:border-border"
                )}
                onClick={() => onSelectFile(file.id)}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-sm truncate pr-6" title={file.fileName}>
                    {file.fileName}
                  </h4>
                  <AlertDialog open={fileToDelete === file.id} onOpenChange={(open) => !open && setFileToDelete(null)}>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10 hover:text-destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFileToDelete(file.id);
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete file?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will permanently delete "{file.fileName}" and all associated transcriptions.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          onClick={() => {
                            deleteFile.mutate(file.id);
                            if (selectedFileId === file.id) onSelectFile(null);
                            setFileToDelete(null);
                          }}
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <StatusBadge status={file.transcriptionStatus} />
                  <span className="text-muted-foreground">
                    {format(new Date(file.createdAt!), "MMM d")}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
