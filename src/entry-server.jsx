import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes.jsx';

export { pages, findPage } from './seo/pages.js';

// React escapes quotes and brackets inside <style>, but browsers read that
// text literally. Undo the escaping so the CSS works as written.
const restoreStyles = (html) =>
  html.replace(
    /(<style[^>]*>)([\s\S]*?)(<\/style>)/g,
    (_, open, css, close) =>
      open +
      css
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#x27;/g, "'")
        .replace(/&amp;/g, '&') +
      close
  );

export const render = (path) =>
  restoreStyles(
    renderToString(
      <React.StrictMode>
        <StaticRouter location={path}>
          <AppRoutes />
        </StaticRouter>
      </React.StrictMode>
    )
  );
