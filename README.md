# SS Computers Ajmer — Storefront & Admin Control Panel

Complete local IT hardware & refurbished laptop e-commerce catalog with an integrated Admin Control Panel for adding/deleting items and updating prices in real time.

## Folder Structure (`C:\ss_computer`)
- `server.js` — Express backend API (serves storefront + handles item CRUD & price updates)
- `package.json` — Node.js dependencies
- `schema.sql` — MySQL database schema (if you wish to connect MySQL Workbench later)
- `data/products.json` — Auto-created local JSON database for instant zero-config persistence
- `public/index.html` — Customer Storefront (`http://localhost:3000`)
- `public/admin.html` — Admin Control Panel (`http://localhost:3000/admin.html`)
- `start_ss_computer.bat` — One-click Windows launcher

## How to Install & Run on Windows (`C:\ss_computer`)
1. Extract the contents of `ss_computer.zip` directly into `C:\ss_computer`.
2. Ensure **Node.js** is installed on Windows.
3. Double-click `C:\ss_computer\start_ss_computer.bat` (or open Git Bash / CMD in `C:\ss_computer` and run `npm install` followed by `npm start`).
4. Open your browser:
   - **Customer Website:** `http://localhost:3000`
   - **Admin Control Panel:** `http://localhost:3000/admin.html`

## Default Admin Credentials
- **Username:** `admin`
- **Password:** `ssajmer@2026`
*(You can change these at the top of `server.js`)*

## Customization Notes
- Update your shop phone/WhatsApp number in `public/index.html` and `public/js/store.js` (`WHATSAPP_NUMBER`).
- Update your exact Ajmer shop address in the footer of `public/index.html`.
# ss-computers-ajmer
