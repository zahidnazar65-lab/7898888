import { useEffect, useRef } from 'react';

// Adsterra iframe-format banner — injects the exact supplied code unmodified.
// The /22/ scripts read the global `atOptions` at execution time, so units are
// queued and injected one at a time to avoid one ad's options overwriting another's.
type Props = {
  adKey: string;
  width: number;
  height: number;
  className?: string;
};

let injectionQueue: Promise<void> = Promise.resolve();

export default function AdsterraAd({ adKey, width, height, className = '' }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const injectedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || injectedRef.current) return;

    const src = `https://bicea.org/22/${adKey}`;
    // DOM-level guard against a duplicate script for this key already being present.
    if (document.querySelector(`script[src="${src}"]`)) {
      injectedRef.current = true;
      return;
    }
    injectedRef.current = true;

    injectionQueue = injectionQueue.then(
      () =>
        new Promise<void>((resolve) => {
          (window as unknown as { atOptions: Record<string, unknown> }).atOptions = {
            'key': adKey,
            'format': 'iframe',
            'height': height,
            'width': width,
            'params': {},
          };

          const script = document.createElement('script');
          script.setAttribute('data-cfasync', 'false');
          script.src = src;
          script.addEventListener('load', () => resolve());
          script.addEventListener('error', () => resolve());
          container.appendChild(script);
          // Safety net so the queue never stalls if load/error never fire.
          setTimeout(resolve, 10000);
        })
    );
  }, [adKey, width, height]);

  return (
    <div className={className} aria-hidden="true">
      <div
        ref={containerRef}
        style={{ width, height, maxWidth: '100%' }}
        className="mx-auto overflow-hidden"
      />
    </div>
  );
}
