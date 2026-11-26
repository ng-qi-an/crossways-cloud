const configuredOrigins = process.env.CROSSWAYS_WEB_ORIGINS ?? process.env.CROSSWAYS_WEB_URL ?? "";

export const webOrigins = configuredOrigins.split(",").map((origin) => origin.trim()).filter(Boolean).map((origin) => new URL(origin).origin)
