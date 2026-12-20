import { betterAuth } from "better-auth";
import { emailOTP } from "better-auth/plugins";
import type { Env } from "./env";

const emailDetails = {
  "email-verification": {
    subject: "Verify your email",
    heading: "Verify your email",
  },
  "sign-in": {
    subject: "Your sign-in code",
    heading: "Your sign-in code",
  },
  "forget-password": {
    subject: "Reset your password",
    heading: "Reset your password",
  },
  "change-email": {
    subject: "Confirm your email change",
    heading: "Confirm your email change",
  },
} as const;

export function createAuth(env: Env, requestOrigin: string) {
  if (!env.BETTER_AUTH_SECRET || env.BETTER_AUTH_SECRET.length < 32) {
    throw new Error("BETTER_AUTH_SECRET must be configured with at least 32 characters.");
  }

  const trustedOrigins = env.APP_ORIGINS.split(",").map(origin => origin.trim()).filter(Boolean);
  if (trustedOrigins.length === 0) {
    throw new Error("Configure at least one exact frontend origin in APP_ORIGINS.");
  }

  return betterAuth({
    appName: "Secure Sense",
    baseURL: env.API_ORIGIN || requestOrigin,
    secret: env.BETTER_AUTH_SECRET,
    database: env.DB,
    trustedOrigins,
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      minPasswordLength: 8,
    },
    emailVerification: {
      sendOnSignUp: true,
    },
    user: {
      additionalFields: {
        role: {
          type: "string",
          required: false,
          defaultValue: "user",
          input: false,
        },
      },
    },
    plugins: [
      emailOTP({
        otpLength: 6,
        expiresIn: 60 * 60,
        allowedAttempts: 5,
        disableSignUp: true,
        sendVerificationOnSignUp: true,
        overrideDefaultEmailVerification: true,
        storeOTP: "hashed",
        async sendVerificationOTP({ email, otp, type }) {
          if (!env.RESEND_API_KEY || !env.RESEND_FROM) {
            throw new Error("Configure RESEND_API_KEY and RESEND_FROM before enabling email authentication.");
          }

          const details = emailDetails[type];
          const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              authorization: `Bearer ${env.RESEND_API_KEY}`,
              "content-type": "application/json",
            },
            body: JSON.stringify({
              from: env.RESEND_FROM,
              to: [email],
              subject: details.subject,
              text: `${details.heading}. Your code is ${otp}. It expires in one hour.`,
              html: `<p>${details.heading}.</p><p>Your code is <strong>${otp}</strong>.</p><p>It expires in one hour. If you did not request this, you can ignore this email.</p>`,
            }),
          });

          if (!response.ok) {
            throw new Error(`Email delivery failed with HTTP ${response.status}.`);
          }
        },
      }),
    ],
    advanced: {
      ipAddress: {
        ipAddressHeaders: ["cf-connecting-ip"],
      },
    },
    rateLimit: {
      enabled: true,
    },
  });
}
