import { useEffect } from "react";
import { create } from "zustand";

type MountedStore = {
  mounted: boolean;
  setMounted: (value: boolean) => void;
};

const useMountedStore = create<MountedStore>((set) => ({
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
