// Deduplicate large offline CSS images while preserving cascade and shorthand semantics.
// CSS custom properties hold complete url() tokens, never relative paths.
function deduplicateCssAssets(css, entries) {
  const variables=[];
  for(const [name,mime] of entries) {
    if(mime!=='image/webp')continue;
    const escaped=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const pattern=new RegExp(`url\\(\\s*(['"]?)${escaped}\\1\\s*\\)`,'g');
    if([...css.matchAll(pattern)].length<2)continue;
    const key=`--offline-art-${variables.length}`;
    variables.push(`${key}:url(${name})`);
    css=css.replace(pattern,`var(${key})`);
  }
  return variables.length?`:root{${variables.join(';')}}\n${css}`:css;
}
module.exports={deduplicateCssAssets};
