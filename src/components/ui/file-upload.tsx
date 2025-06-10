"use client";

import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  X,
  FileText,
  Image as ImageIcon,
  AlertCircle,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  validateFile,
  ACCEPTED_FILE_TYPES,
  MAX_FILE_SIZE,
} from "@/lib/validations/contact";

interface FileWithPreview extends File {
  preview?: string;
  id: string;
  uploadProgress?: number;
  uploadStatus?: "pending" | "uploading" | "success" | "error";
  errorMessage?: string;
  sanityAsset?: {
    _id: string;
    url: string;
    originalFilename: string;
    size: number;
    mimeType: string;
  };
}

interface FileUploadProps {
  files: FileWithPreview[];
  onFilesChange: (files: FileWithPreview[]) => void;
  maxFiles?: number;
  className?: string;
  disabled?: boolean;
}

export function FileUpload({
  files,
  onFilesChange,
  maxFiles = 3,
  className,
  disabled = false,
}: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);

  // Fonction pour uploader un fichier vers Sanity
  const uploadFileToSanity = async (file: FileWithPreview) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Erreur lors de l'upload");
      }

      const result = await response.json();
      return result.asset;
    } catch (error) {
      console.error("Erreur upload:", error);
      throw error;
    }
  };

  const onDrop = useCallback(
    async (acceptedFiles: File[], rejectedFiles: any[]) => {
      // Traiter les fichiers rejetés
      if (rejectedFiles.length > 0) {
        console.warn("Fichiers rejetés:", rejectedFiles);
      }

      // Traiter les fichiers acceptés
      const newFiles: FileWithPreview[] = acceptedFiles.map(file => {
        const validation = validateFile(file);
        const fileWithPreview: FileWithPreview = {
          ...file,
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          uploadStatus: validation.isValid ? "pending" : "error",
          uploadProgress: 0,
          errorMessage: validation.isValid
            ? undefined
            : validation.errors.join(", "),
        };

        // Créer une prévisualisation pour les images
        if (file.type.startsWith("image/")) {
          fileWithPreview.preview = URL.createObjectURL(file);
        }

        return fileWithPreview;
      });

      // Limiter le nombre de fichiers
      const totalFiles = files.length + newFiles.length;
      const filesToAdd =
        totalFiles > maxFiles
          ? newFiles.slice(0, maxFiles - files.length)
          : newFiles;

      // Ajouter les fichiers à la liste
      const updatedFiles = [...files, ...filesToAdd];
      onFilesChange(updatedFiles);

      // Uploader chaque fichier valide
      for (const file of filesToAdd) {
        if (file.uploadStatus === "pending") {
          // Mettre à jour le statut à "uploading"
          const fileIndex = updatedFiles.findIndex(f => f.id === file.id);
          if (fileIndex !== -1) {
            const newFiles = [...updatedFiles];
            newFiles[fileIndex] = {
              ...file,
              uploadStatus: "uploading",
              uploadProgress: 0,
            };
            onFilesChange(newFiles);

            try {
              // Simuler la progression
              const progressInterval = setInterval(() => {
                const currentFiles = [...newFiles];
                const currentFile = currentFiles[fileIndex];
                if (
                  currentFile &&
                  currentFile.uploadProgress !== undefined &&
                  currentFile.uploadProgress < 90
                ) {
                  currentFile.uploadProgress += 10;
                  onFilesChange(currentFiles);
                }
              }, 200);

              // Upload réel
              const asset = await uploadFileToSanity(file);

              clearInterval(progressInterval);

              // Mettre à jour avec le succès
              const finalFiles = [...newFiles];
              finalFiles[fileIndex] = {
                ...file,
                uploadStatus: "success",
                uploadProgress: 100,
                // Ajouter les informations de l'asset Sanity
                sanityAsset: asset,
              };
              onFilesChange(finalFiles);
            } catch (error) {
              // Mettre à jour avec l'erreur
              const errorFiles = [...newFiles];
              errorFiles[fileIndex] = {
                ...file,
                uploadStatus: "error",
                uploadProgress: 0,
                errorMessage:
                  error instanceof Error ? error.message : "Erreur d'upload",
              };
              onFilesChange(errorFiles);
            }
          }
        }
      }
    },
    [files, onFilesChange, maxFiles]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_FILE_TYPES.reduce(
      (acc, type) => {
        acc[type] = [];
        return acc;
      },
      {} as Record<string, string[]>
    ),
    maxSize: MAX_FILE_SIZE,
    disabled,
    onDragEnter: () => setDragActive(true),
    onDragLeave: () => setDragActive(false),
  });

  const removeFile = (fileId: string) => {
    const updatedFiles = files.filter(file => file.id !== fileId);
    // Nettoyer les URLs de prévisualisation
    files.forEach(file => {
      if (file.preview && file.id === fileId) {
        URL.revokeObjectURL(file.preview);
      }
    });
    onFilesChange(updatedFiles);
  };

  const getFileIcon = (file: FileWithPreview) => {
    if (file.type.startsWith("image/")) {
      return <ImageIcon className="h-4 w-4" />;
    }
    return <FileText className="h-4 w-4" />;
  };

  const getFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getStatusIcon = (file: FileWithPreview) => {
    switch (file.uploadStatus) {
      case "uploading":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />;
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return getFileIcon(file);
    }
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Zone de drop */}
      <div
        {...getRootProps()}
        className={cn(
          "relative cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition-all duration-200",
          isDragActive || dragActive
            ? "border-green-500 bg-green-50"
            : "border-gray-300 hover:border-gray-400",
          disabled && "cursor-not-allowed opacity-50",
          files.length >= maxFiles && "cursor-not-allowed opacity-50"
        )}
      >
        <input {...getInputProps()} />

        <motion.div
          animate={{
            scale: isDragActive || dragActive ? 1.05 : 1,
          }}
          transition={{ duration: 0.2 }}
          className="space-y-3"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
            <Upload
              className={cn(
                "h-6 w-6",
                isDragActive || dragActive ? "text-green-600" : "text-gray-400"
              )}
            />
          </div>

          <div>
            <p className="text-sm font-medium text-gray-900">
              {isDragActive || dragActive
                ? "Déposez vos fichiers ici"
                : "Glissez vos fichiers ici ou cliquez pour sélectionner"}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              PDF, DOC, DOCX, JPG, PNG, WEBP (max {getFileSize(MAX_FILE_SIZE)}{" "}
              par fichier)
            </p>
            <p className="text-xs text-gray-500">
              Maximum {maxFiles} fichier{maxFiles > 1 ? "s" : ""}
            </p>
          </div>
        </motion.div>

        {files.length >= maxFiles && (
          <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-gray-50/80">
            <p className="text-sm font-medium text-gray-600">
              Limite de fichiers atteinte ({maxFiles})
            </p>
          </div>
        )}
      </div>

      {/* Liste des fichiers */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-gray-900">
                Fichiers sélectionnés ({files.length}/{maxFiles})
              </h4>
            </div>

            <div className="space-y-2">
              {files.map(file => (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border p-3 transition-colors",
                    file.uploadStatus === "error"
                      ? "border-red-200 bg-red-50"
                      : "border-gray-200 bg-gray-50"
                  )}
                >
                  {/* Prévisualisation ou icône */}
                  <div className="flex-shrink-0">
                    {file.preview ? (
                      <div className="h-10 w-10 overflow-hidden rounded border">
                        <img
                          src={file.preview}
                          alt={file.name}
                          className="h-full w-full object-cover"
                          onLoad={() => URL.revokeObjectURL(file.preview!)}
                        />
                      </div>
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded border bg-white">
                        {getStatusIcon(file)}
                      </div>
                    )}
                  </div>

                  {/* Informations du fichier */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900">
                      {file.name}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span>{getFileSize(file.size)}</span>
                      {file.uploadStatus && (
                        <Badge
                          variant={
                            file.uploadStatus === "error"
                              ? "destructive"
                              : file.uploadStatus === "success"
                                ? "default"
                                : "secondary"
                          }
                          className="text-xs"
                        >
                          {file.uploadStatus === "pending" && "En attente"}
                          {file.uploadStatus === "uploading" && "Upload..."}
                          {file.uploadStatus === "success" && "Succès"}
                          {file.uploadStatus === "error" && "Erreur"}
                        </Badge>
                      )}
                    </div>

                    {/* Barre de progression */}
                    {file.uploadStatus === "uploading" &&
                      file.uploadProgress !== undefined && (
                        <Progress
                          value={file.uploadProgress}
                          className="mt-1 h-1"
                        />
                      )}

                    {/* Message d'erreur */}
                    {file.errorMessage && (
                      <p className="mt-1 text-xs text-red-600">
                        {file.errorMessage}
                      </p>
                    )}
                  </div>

                  {/* Bouton de suppression */}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(file.id)}
                    className="flex-shrink-0 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
