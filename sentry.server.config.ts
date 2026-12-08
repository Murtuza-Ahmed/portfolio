import * as Sentry from "@sentry/nextjs";

// The DSN is a public identifier, not a secret — safe to keep in code.
Sentry.init({
  dsn: "https://7862e7845f5e53c3389dcbef34f52493@o4512562331975680.ingest.de.sentry.io/4512562360221776",
  tracesSampleRate: 0.2,
});
