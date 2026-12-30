"use client";

import { Button } from "@/components/ui/button";

export function GoogleAuthButton() {
  function handleGoogleLogin() {
    // TODO: Implement Google OAuth.
  }

  return (
    <Button
      type="button"
      variant="outline"
      className="w-full"
      onClick={handleGoogleLogin}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        className="size-4"
        aria-hidden="true"
      >
        <path
          fill="#FFC107"
          d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.8 6-15Z"
        />
        <path
          fill="#4CAF50"
          d="M24 44c5.4 0 9.9-1.8 13.2-4.9l-6.7-5.1c-1.8 1.2-4 1.9-6.5 1.9-5.1 0-9.4-3.4-10.9-8H6.2v5.3C9.5 39.6 16.2 44 24 44Z"
        />
        <path
          fill="#1976D2"
          d="M13.1 27.9a12 12 0 0 1 0-7.8v-5.3H6.2a20 20 0 0 0 0 18.4l6.9-5.3Z"
        />
        <path
          fill="#EA4335"
          d="M24 12.1c2.9 0 5.5 1 7.5 2.9l5.9-5.9C33.9 5.8 29.4 4 24 4 16.2 4 9.5 8.4 6.2 14.8l6.9 5.3c1.5-4.6 5.8-8 10.9-8Z"
        />
      </svg>
      Continue with Google
    </Button>
  );
}
