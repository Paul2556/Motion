// rMotion is the experimental channel: its own Vercel and Firebase projects,
// built with VITE_RELEASE_CHANNEL=rmotion. Public on purpose, so anyone can
// watch work in progress.
export const IS_RMOTION = import.meta.env.VITE_RELEASE_CHANNEL === "rmotion";
