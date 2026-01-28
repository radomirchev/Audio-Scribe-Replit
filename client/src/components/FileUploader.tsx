import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useUploadFile } from "@/hooks/use-files";
import { Upload, Loader2, FileAudio, FileVideo } from "lucide-react";
import { cn } from "@/lib/utils";

export function FileUploader({ className }: { className?: string }) {
  const uploadFile = useUploadFile();

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        uploadFile.mutate(acceptedFiles[0]);
      }
    },
    [uploadFile]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "audio/*": [],
      "video/*": [],
    },
    maxFiles: 1,
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative group cursor-pointer border-2 border-dashed rounded-xl p-8 transition-all duration-200 ease-out",
        "hover:border-primary hover:bg-primary/5",
        isDragActive ? "border-primary bg-primary/10 scale-[0.99]" : "border-border bg-card",
        uploadFile.isPending && "opacity-50 pointer-events-none",
        className
      )}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center justify-center text-center space-y-3">
        {uploadFile.isPending ? (
          <div className="p-4 bg-background rounded-full shadow-sm">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          </div>
        ) : (
          <div className="p-4 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
            {isDragActive ? (
              <Upload className="h-8 w-8" />
            ) : (
              <div className="flex -space-x-1">
                <FileAudio className="h-8 w-8 transform -rotate-6" />
                <FileVideo className="h-8 w-8 transform rotate-6" />
              </div>
            )}
          </div>
        )}
        
        <div className="space-y-1">
          <h3 className="font-semibold text-foreground">
            {uploadFile.isPending ? "Uploading..." : isDragActive ? "Drop file here" : "Upload media"}
          </h3>
          <p className="text-sm text-muted-foreground max-w-[240px] mx-auto">
            Drag & drop or click to select audio/video files (MP3, WAV, MP4)
          </p>
        </div>
      </div>
    </div>
  );
}
