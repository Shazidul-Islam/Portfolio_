/**
 * Runs before the page paints, so the correct theme is applied with no flash.
 * Default is dark; a stored choice wins, otherwise the OS preference is used.
 */
export function ThemeScript() {
  const script = `(function(){try{var s=localStorage.getItem("theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var r=document.documentElement;r.classList.toggle("light",!d);r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
