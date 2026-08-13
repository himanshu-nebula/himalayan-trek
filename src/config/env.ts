import * as z from 'zod';
import 'dotenv/config';

const createEnv = () => {
  const EnvSchema = z.object({
    API_URL: z.string(),
    APP_URL: z.string().optional(),
  });

  // On server-side, construct URL from environment
  const port = process.env.PORT || '3000';
  const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'http';
  const host = process.env.HOST || 'localhost';
  const defaultAppUrl = `${protocol}://${host}:${port}`;
  const defaultApiUrl = `${defaultAppUrl}/api`;

  const envVars = {
    API_URL: process.env.NEXT_PUBLIC_API_URL || defaultApiUrl,
    APP_URL: process.env.NEXT_PUBLIC_URL || defaultAppUrl,
  };

  const parsedEnv = EnvSchema.safeParse(envVars);

  if (!parsedEnv.success) {
    throw new Error(
      `Invalid env provided.
  The following variables are missing or invalid:
  ${Object.entries(parsedEnv.error.flatten().fieldErrors)
    .map(([k, v]) => `- ${k}: ${v}`)
    .join('\n')}
  `,
    );
  }

  return parsedEnv.data ?? {};
};

export const env = createEnv();
