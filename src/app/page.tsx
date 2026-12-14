import { Suspense } from "react";
import CapsuleEntry from "@/components/CapsuleEntry";
import CapsuleLoading from "@/components/CapsuleLoading";

export default function Home() {
  return (
    <Suspense fallback={<CapsuleLoading />}>
      <CapsuleEntry />
    </Suspense>
  );
}