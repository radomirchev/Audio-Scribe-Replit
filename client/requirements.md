## Packages
react-dropzone | For drag-and-drop file uploads
date-fns | For date formatting
framer-motion | For smooth UI transitions and animations
clsx | For conditional class names
tailwind-merge | For merging tailwind classes

## Notes
- File uploads use multipart/form-data via POST /api/files
- Transcription text editing uses PATCH /api/files/:id/transcription
- Status polling might be needed for transcription progress (pending -> completed)
