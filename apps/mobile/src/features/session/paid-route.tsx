import { Redirect } from "expo-router";
import type { PropsWithChildren } from "react";
import { useSession } from "./session-provider";

export function PaidRoute({ children }: PropsWithChildren) {
  const { session } = useSession();

  if (!session.isPaid) {
    return <Redirect href="/paywall" />;
  }

  return children;
}
