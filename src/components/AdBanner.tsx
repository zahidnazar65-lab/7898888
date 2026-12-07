import { useEffect, useRef } from 'react';

// Original Adsterra code — do not modify.
// <script async fetchpriority="high" data-cfasync="false" src="https://bicea.org/21/5f65ac190e619f964eed11dcbd93daf1"></script>
// <div id="container-5f65ac190e619f964eed11dcbd93daf1"></div>
const AD_SCRIPT_SRC = 'https://bicea.org/21/5f65ac190e619f964eed11dcbd93daf1';
const AD_CONTAINER_ID = 'container-5f65ac190e619f964eed11dcbd93daf1';

// Module-level guard so the script is injected at most once per page load,
// even if this component mounts on several pages in the SPA.
let adScriptInjected = false;

export default function AdBanner({ className = '' }: { className?: string }) {
  const injectedRef = useRef(false);

  useEffect(() => {
    if (adScriptInjected || injectedRef.current) return;
    // Extra DOM-level guard in case the script was added by something else.
    if (document.querySelector(`script[src="${AD_SCRIPT_SRC}"]`)) {
      adScriptInjected = true;
      injectedRef.current = true;
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = AD_SCRIPT_SRC;
    document.body.appendChild(script);

    adScriptInjected = true;
    injectedRef.current = true;
  }, []);

  return (
    <div
      className={`w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}
      aria-hidden="true"
    >
      <div className="w-full min-h-[90px] sm:min-h-[100px] flex items-center justify-center overflow-hidden">
        <div id={AD_CONTAINER_ID} className="w-full text-center" />
      </div>
    </div>
  );
}
