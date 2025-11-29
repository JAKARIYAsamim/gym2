# KINETIC - Future Fitness Web Application

A futuristic, high-performance gym website with a built-in Content Management System (CMS).

## 🚀 Features

-   **High-End UI**: Glassmorphism, 3D interactions, parallax scrolling, and neon aesthetics.
-   **Dynamic Content**: Edit text, images, and lists (trainers, products, pricing) via the Dashboard.
-   **Admin Dashboard**: Manage content, theme colors, and view form submissions.
-   **Responsive**: Mobile-first design that scales to large desktops.
-   **Animations**: Powered by Framer Motion for cinematic reveals.

## 🛠 Project Structure

-   `App.tsx`: Main entry point. Handles routing between Site, Login, and Dashboard.
-   `components/`: Contains all UI blocks.
    -   `Dashboard.tsx`: The CMS logic.
    -   `PurchaseModal.tsx`: Order forms.
    -   `Hero.tsx`, `About.tsx`, etc.: Individual website sections.
-   `context/SiteContext.tsx`: Global state management. Handles persistence (localStorage) and auth.
-   `types.ts`: TypeScript definitions for the data models.

## 💻 How to Use the Dashboard

1.  **Access**: Click the "Admin" lock icon in the footer of the website.
2.  **Login**: Default password is `admin123`.
3.  **Sections Tab**:
    -   **Reorder**: Use Up/Down arrows to change section order.
    -   **Visibility**: Click the Eye icon to hide/show sections.
    -   **Edit**: Click "Edit Content" to open the editor. You can add items to lists (e.g., add a new product) or change text.
4.  **Appearance Tab**: Change the global neon accent color.
5.  **Submissions Tab**: View contact messages and orders.

## 🎨 Customizing Code (Developer Guide)

### Changing Images
Images are currently hosted on Unsplash or Picsum. To use your own:
1.  Upload images to a host (or `public/` folder if using a local bundler).
2.  Go to the Dashboard -> Select the Section (e.g., Hero) -> Edit.
3.  Paste your image URL into the image field.

### Changing Icons
The project uses `lucide-react`.
1.  Import the icon in the relevant component file.
    ```typescript
    import { NewIconName } from 'lucide-react';
    ```
2.  Replace `<OldIcon />` with `<NewIconName />`.

### Modifying the Theme
-   **Colors**: The brand color is dynamic (`var(--color-brand)`).
-   **Fonts**: 'Oswald' (Headings) and 'Inter' (Body). Defined in `index.html`.

### Adding a New Section
1.  Create `components/NewSection.tsx`.
2.  Add a new type definition in `types.ts` if needed.
3.  Register the component in `App.tsx` inside the `renderSection` function.
4.  Add the default data to `DEFAULT_SECTIONS` in `context/SiteContext.tsx`.

## ⚠️ Data Persistence
This demo uses `localStorage` to save your changes. If you clear your browser cache, the site will reset to default data.

## 🔑 Default Credentials
-   **Password**: `admin123`
