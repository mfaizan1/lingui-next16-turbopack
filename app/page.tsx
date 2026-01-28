"use client";

import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";

export default function Home() {
  useLingui();
  return (
    <main>
      <h1>{t`Hello World`}</h1>
    </main>
  );
}
