import { useEffect, useRef } from "react";
import { useUpdate } from "react-use";
import { create } from "zustand";

const useMountedStore = create<{
  mounted: boolean;
  setMounted: (value: boolean) => void;
}>((set) => ({
  mounted: false,
  setMounted: (value: boolean) => set({ mounted: value }),
}));

export default function useMounted() {
  const [mounted, setMounted] = useMountedStore((state) => [state.mounted, state.setMounted]);

  useEffect(() => {
    if (!mounted) setMounted(true);
  });

  return mounted;
}
