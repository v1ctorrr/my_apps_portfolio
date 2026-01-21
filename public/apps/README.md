# App Assets Folder

This folder contains the assets for each app in your portfolio.

## Folder Structure

Each app has its own folder:
- `app-1/` - Assets for the first app
- `app-2/` - Assets for the second app
- `app-3/` - Assets for the third app
- `app-4/` - Assets for the fourth app

## File Naming

Place your files in each app's folder with these names:

- **App Icon**: `icon.png` (or `icon.jpg`, `icon.svg`, etc.)
- **Phone Screen Image**: `phone.png` (or `phone.jpg`, `phone.svg`, etc.)

## Example Structure

```
public/apps/
├── app-1/
│   ├── icon.png
│   └── phone.png
├── app-2/
│   ├── icon.png
│   └── phone.png
├── app-3/
│   ├── icon.png
│   └── phone.png
└── app-4/
    ├── icon.png
    └── phone.png
```

## Usage in Next.js

You can reference these images in your code like this:

```jsx
<Image src="/apps/app-1/icon.png" alt="App 1 Icon" />
<Image src="/apps/app-1/phone.png" alt="App 1 Phone Screenshot" />
```

Note: Next.js automatically serves files from the `public` folder at the root URL path.


