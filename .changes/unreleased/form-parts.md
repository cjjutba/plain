---
type: breaking
---

FileUpload puts `name` on a hidden input, refuses dropped files that do not match `accept`, and calls `rejectedMessage(file, reason)` for each one. TagInput posts one value for each tag, so read them with `formData.getAll(name)`.
