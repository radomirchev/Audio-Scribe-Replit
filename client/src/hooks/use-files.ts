import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { FileResponse } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useFiles() {
  return useQuery({
    queryKey: [api.files.list.path],
    queryFn: async () => {
      const res = await fetch(api.files.list.path);
      if (!res.ok) throw new Error("Failed to fetch files");
      return api.files.list.responses[200].parse(await res.json());
    },
    // Poll every 5 seconds to check for status updates if any file is processing
    refetchInterval: (query) => {
      const data = query.state.data as FileResponse[] | undefined;
      if (data?.some((f) => f.transcriptionStatus === "processing")) {
        return 5000;
      }
      return false;
    },
  });
}

export function useFile(id: number | null) {
  return useQuery({
    queryKey: [api.files.get.path, id],
    queryFn: async () => {
      if (!id) return null;
      const url = buildUrl(api.files.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch file");
      return api.files.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
    // Poll if processing
    refetchInterval: (query) => {
      const data = query.state.data as FileResponse | undefined | null;
      if (data?.transcriptionStatus === "processing") {
        return 2000;
      }
      return false;
    },
  });
}

export function useUploadFile() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(api.files.upload.path, {
        method: api.files.upload.method,
        body: formData,
        // No Content-Type header; fetch adds boundary for multipart automatically
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.files.upload.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to upload file");
      }
      return api.files.upload.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.files.list.path] });
      toast({
        title: "File uploaded",
        description: "Your file is ready to be transcribed.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Upload failed",
        description: error.message,
      });
    },
  });
}

export function useTranscribeFile() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.files.transcribe.path, { id });
      const res = await fetch(url, {
        method: api.files.transcribe.method,
      });

      if (!res.ok) throw new Error("Failed to start transcription");
      return api.files.transcribe.responses[200].parse(await res.json());
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: [api.files.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.files.get.path, id] });
      toast({
        title: "Transcription started",
        description: "We are processing your file. This may take a moment.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Transcription failed",
        description: error.message,
      });
    },
  });
}

export function useUpdateTranscription() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, text }: { id: number; text: string }) => {
      const url = buildUrl(api.files.updateTranscription.path, { id });
      const res = await fetch(url, {
        method: api.files.updateTranscription.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error("Failed to update transcription");
      return api.files.updateTranscription.responses[200].parse(await res.json());
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: [api.files.get.path, id] });
      toast({
        title: "Saved",
        description: "Transcription changes saved successfully.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Save failed",
        description: error.message,
      });
    },
  });
}

export function useDeleteFile() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.files.delete.path, { id });
      const res = await fetch(url, {
        method: api.files.delete.method,
      });

      if (!res.ok) throw new Error("Failed to delete file");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.files.list.path] });
      toast({
        title: "Deleted",
        description: "File has been removed.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Delete failed",
        description: error.message,
      });
    },
  });
}
