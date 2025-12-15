import { z } from 'zod';
import type { TFunction } from 'i18next';

export const getLoginSchema = (t: TFunction) => z.object({
  email: z
    .string()
    .min(1, t('auth.emailRequired'))
    .email(t('auth.emailInvalid')),
  password: z
    .string()
    .min(1, t('auth.passwordRequired'))
    .min(6, t('auth.passwordMinLength')),
  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<ReturnType<typeof getLoginSchema>>;
