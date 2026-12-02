/*
 * Global Runtime Configuration - The African Diplomat (TAD)
 * ---------------------------------------------------------
 * Adjust these settings depending on your GoDaddy hosting type:
 *
 * 1) GoDaddy Shared Web Hosting (cPanel / public_html static upload) + External Backend (Render / API Subdomain):
 *    - Keep SAME_ORIGIN: false
 *    - Set BACKEND_URL to your live backend URL (default: 'https://newssite-backend.onrender.com' or e.g. 'https://api.theafricadiplomat.com')
 *
 * 2) GoDaddy VPS or cPanel "Setup Node.js App" (Full-Stack Single Server hosting backend + frontend together):
 *    - Set SAME_ORIGIN: true
 *    - Leave BACKEND_URL: ''
 */
window.TAD_CONFIG = {
  SAME_ORIGIN: false,
  BACKEND_URL: 'https://newssite-backend.onrender.com',
  SITE_NAME: 'The African Diplomat'
};
