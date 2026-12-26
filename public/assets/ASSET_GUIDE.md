# Portfolio Asset Replacement Guide

This folder holds your dedicated portfolio assets so you can update them without editing application code:

1. **Profile Photo**
   - Path: `public/assets/profile.jpg`
   - Replace this file with an updated portrait anytime (keep the filename `profile.jpg` or update `PERSONAL_INFO.profilePhoto` in `src/data/portfolioData.js`).

2. **Resume PDF**
   - Path: `public/assets/Tirthraj_Shewale_Resume.pdf`
   - Place your actual resume PDF here with this exact filename. The **Download Resume** buttons across the site will download it directly.

3. **Project Screenshots**
   - Folder: `public/assets/projects/`
   - Replace the SVG thumbnails (`citizenai.svg`, `serveit.svg`, `campus-market.svg`, `ecommerce.svg`, `portfolio.svg`) with real screenshots and update the paths in `PROJECTS` inside `src/data/portfolioData.js`.

4. **Certificates**
   - Folder: `public/assets/certificates/`
   - Add certificate image (`.png`, `.jpg`) or `.pdf` files here and add entries to `CERTIFICATIONS` in `src/data/portfolioData.js` with `fileUrl: "/assets/certificates/your-file.pdf"`.
