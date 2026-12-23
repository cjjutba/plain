---
type: breaking
---

FileUpload puts `name` on a hidden input and refuses dropped files that do not match `accept`. `rejectedMessage(file, reason)` is new and changes what it says about each one. TagInput posts one value for each tag, so read them with `formData.getAll(name)`.
