/** Open links to other sites in a new tab (same behaviour as the old Hexo setup). */
export function rehypeExternalLinks({ site }) {
  const host = new URL(site).host;
  const visit = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const href = String(node.properties?.href ?? '');
      if (/^https?:\/\//.test(href) && new URL(href).host !== host) {
        node.properties.target = '_blank';
        node.properties.rel = ['noopener', 'noreferrer'];
      }
    }
    node.children?.forEach(visit);
  };
  return (tree) => visit(tree);
}
