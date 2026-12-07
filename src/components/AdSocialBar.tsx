import { useEffect } from 'react';

// Original Adsterra Social Bar code — do not modify.
// <script data-cfasync="false" src="https://bicea.org/14/baeb606c1b92f7610ba4b5bd14126d31"></script>
const SOCIAL_BAR_SRC = 'https://bicea.org/14/baeb606c1b92f7610ba4b5bd14126d31';

// Module-level guard so the script is injected at most once per page load.
let socialBarInjected = false;

export default function AdSocialBar() {
  useEffect(() => {
    if (socialBarInjected) return;
    // DOM-level guard in case the script was added by something else.
    if (document.querySelector(`script[src="${SOCIAL_BAR_SRC}"]`)) {
      socialBarInjected = true;
      return;
    }

    const script = document.createElement('script');
    script.setAttribute('data-cfasync', 'false');
    script.src = SOCIAL_BAR_SRC;
    document.body.appendChild(script);

    socialBarInjected = true;
  }, []);

  // The Social Bar renders its own floating UI; this component renders nothing.
  return null;
}
