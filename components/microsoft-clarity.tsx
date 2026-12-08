import Script from "next/script";

/**
 * Microsoft Clarity (heatmaps + session recordings).
 *
 * The project ID comes from NEXT_PUBLIC_CLARITY_PROJECT_ID, so it is set
 * once in Vercel (Project Settings -> Environment Variables) and never has
 * to be pasted into code. Without the variable — or outside production —
 * this renders nothing, so local development stays untracked.
 */
export function MicrosoftClarity() {
  const projectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim();

  if (!projectId || process.env.NODE_ENV !== "production") {
    return null;
  }

  // Clarity project IDs are short alphanumeric strings. Anything else is a
  // mis-pasted value, and interpolating it into the snippet would break it.
  if (!/^[a-z0-9]+$/i.test(projectId)) {
    return null;
  }

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${projectId}");`}
    </Script>
  );
}
