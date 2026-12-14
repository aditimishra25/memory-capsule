import { cookies } from "next/headers";
import { capsuleData } from "@/config/capsule";
import PinGate from "@/components/PinGate";
import MemoryCapsule from "@/components/MemoryCapsule";

export default async function CapsuleEntry() {
  const cookieStore = await cookies();
  const unlocked = cookieStore.get("capsule_unlocked")?.value === "true";
  const { requirePin } = capsuleData.meta.features;

  if (requirePin && !unlocked) {
    return (
      <PinGate
        meta={{
          title: capsuleData.meta.title,
          subtitle: capsuleData.meta.subtitle,
          initials: capsuleData.meta.initials,
        }}
      />
    );
  }

  return <MemoryCapsule data={capsuleData} />;
}