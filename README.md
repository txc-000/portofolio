# Faidzul Umam, portfolio

Source of [faidzulumam.xyz](https://faidzulumam.xyz): one scrolling page in Indonesian and English that tells how I got into building web systems, with a CV you can download as a PDF.

## Highlights

- Scroll animation in plain CSS (scroll-driven animations). Without browser support, or with reduced motion, the whole page is shown still and complete.
- The CV is generated in the browser from the same data as the page, in both languages.
- Strict Content-Security-Policy and other security headers, see `frontend/vercel.json`.

## Structure

- `frontend/`: the live site. React 19, Vite, plain CSS, jsPDF. Text and projects live in `frontend/src/data/`.
- `backend/`: an earlier Laravel API for the same content. The live site does not use it.

## Run it

```bash
cd frontend
npm install
npm run dev
```

A push to `main` deploys to Vercel.

## Contact

Open to full-time, internship and freelance work: [LinkedIn](https://www.linkedin.com/in/faidzul-umam)
