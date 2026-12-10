/* 24x24 stroke icon from inner SVG markup (see data.js) */
export default function Icon({ d, className = 'ic' }) {
  return <svg className={className} viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: d }} />;
}
