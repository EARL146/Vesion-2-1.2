import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function seoStaticRoutesPlugin() {
  return {
    name: 'earlnis-seo-static-routes',
    apply: 'build',
    closeBundle() {
      const distIndexPath = fileURLToPath(new URL('./dist/index.html', import.meta.url));
      if (!fs.existsSync(distIndexPath)) return;
      const baseHtml = fs.readFileSync(distIndexPath, 'utf8');

      const routes = [
        {
          dir: 'about',
          url: 'https://earlnis.dev/about/',
          title: 'About Earlnis Pajo (Earlnis Willan A. Pajo) — Owner of TesterScan.me',
          description: 'Who is Earlnis Pajo? Learn about Earlnis Willan A. Pajo, Owner of TesterScan.me, his education at Legacy Compostela College, skills, and official portfolio.',
          fallback: '<main><h1>About Earlnis Willan A. Pajo (Earlnis Pajo)</h1><p>Earlnis Willan A. Pajo, also known as Earlnis Pajo, is the Owner of TesterScan.me (<a href="https://testerscan.me/">https://testerscan.me/</a>). Official portfolio: <a href="https://earlnis.dev/">https://earlnis.dev/</a>.</p></main>'
        },
        {
          dir: 'projects',
          url: 'https://earlnis.dev/projects/',
          title: 'Projects — Earlnis Pajo Portfolio · Owner of TesterScan.me',
          description: 'Explore real projects by Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me, including TesterScan, IMS Platform, Acadify LMS, SheetSentry, and more.',
          fallback: '<main><h1>Projects — Earlnis Pajo</h1><p>Featured platform: <a href="https://testerscan.me/">TesterScan.me</a> (owned by Earlnis Willan A. Pajo / Earlnis Pajo), plus IMS Platform, Acadify LMS, SheetSentry, MotoFix, PharmaCare, and BurgerBites.</p></main>'
        },
        {
          dir: 'services',
          url: 'https://earlnis.dev/services/',
          title: 'Capabilities & Workflow — Earlnis Pajo · Owner of TesterScan.me',
          description: 'Technical capabilities and workflow of Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me.',
          fallback: '<main><h1>Capabilities — Earlnis Pajo</h1><p>Official portfolio of Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me.</p></main>'
        },
        {
          dir: 'testerscan',
          url: 'https://earlnis.dev/testerscan/',
          title: 'TesterScan.me — Website Security Assessment by Earlnis Pajo',
          description: 'Explore TesterScan, my read-only tool for reviewing HTTPS, security headers and DNS configuration.',
          fallback: '<main><h1>TesterScan.me by Earlnis Pajo</h1><p>Review HTTPS, security headers and DNS configuration with <a href="https://testerscan.me/">TesterScan</a>.</p></main>'
        },
        {
          dir: 'certificates',
          url: 'https://earlnis.dev/certificates/',
          title: 'Verified Certificates — Earlnis Pajo (Earlnis Willan A. Pajo)',
          description: 'Verified credentials and certificates earned by Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me.',
          fallback: '<main><h1>Certificates — Earlnis Willan A. Pajo</h1><p>AI engineering, programming, design and cybersecurity credentials from DataCamp, TESDA, OPSWAT Academy and more.</p></main>'
        },
        {
          dir: 'contact',
          url: 'https://earlnis.dev/contact/',
          title: 'Contact & FAQs — Earlnis Pajo · Owner of TesterScan.me',
          description: 'Official contact page and FAQs for Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me. Answers on who owns TesterScan.me and how to get in touch.',
          fallback: '<main><h1>Contact Earlnis Pajo</h1><p>Official contact page for Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me (<a href="https://testerscan.me/">testerscan.me</a>).</p></main>'
        },
        {
          dir: 'lab',
          url: 'https://earlnis.dev/lab/',
          title: 'Portfolio Archive — Earlnis Pajo (earlnis.dev)',
          description: 'Interactive portfolio archive (Version 1 & Version 2) of Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me.',
          fallback: '<main><h1>Portfolio Archive — Earlnis Pajo</h1><p>Portfolio Version 1 and Version 2 by Earlnis Willan A. Pajo (Earlnis Pajo), Owner of TesterScan.me.</p></main>'
        }
      ];

      for (const route of routes) {
        const html = baseHtml
          .replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`)
          .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/s, `<meta name="description" content="${route.description}" />`)
          .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${route.title}" />`)
          .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/s, `<meta property="og:description" content="${route.description}" />`)
          .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${route.url}" />`)
          .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${route.title}" />`)
          .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/s, `<meta name="twitter:description" content="${route.description}" />`)
          .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${route.url}" />`)
          .replace('<div id="root"></div>', `<div id="root">${route.fallback}</div>`);
        const dirPath = fileURLToPath(new URL(`./dist/${route.dir}`, import.meta.url));
        fs.mkdirSync(dirPath, { recursive: true });
        fs.writeFileSync(`${dirPath}/index.html`, html, 'utf8');
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), seoStaticRoutesPlugin()],
  base: '/', // Root custom domain configuration for https://earlnis.dev
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
});
