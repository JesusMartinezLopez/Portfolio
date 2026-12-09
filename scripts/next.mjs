import { delimiter, dirname } from "node:path";

// Turbopack starts Node workers through PATH. On Windows they need node.exe, not npm's node.cmd.
process.env.PATH = [dirname(process.execPath), process.env.PATH].filter(Boolean).join(delimiter);

await import("next/dist/bin/next");
