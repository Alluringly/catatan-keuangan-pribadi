\# Aturan Pengembangan \& Kolaborasi (RULES.md)



1\. \*\*Workflow Git:\*\* Dilarang melakukan push fitur langsung ke branch `main`. Setiap fitur wajib dikerjakan di \*feature branch\* terpisah dan masuk ke `main` melalui Pull Request (PR).

2\. \*\*Konvensi Commit:\*\* Gunakan format `feat:`, `fix:`, `docs:`, `style:`, atau `chore:`.

3\. \*\*Immutability State:\*\* Pembaruan array state `transactions` di React wajib bersifat \*immutable\* (`\[...prev, newItem]`, `.filter()`, `.map()`).

4\. \*\*Build Check:\*\* Pastikan perintah `npm run build` berjalan tanpa error sebelum mengajukan PR.

