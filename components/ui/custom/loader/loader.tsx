type LoaderProps = {
  children?: React.ReactNode;
};

export function Loader({ children }: LoaderProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center">
      <h2 className="text-greenDK text-2xl">Chargement...</h2>
    </div>
  );
}
