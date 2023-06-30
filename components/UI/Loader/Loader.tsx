type LoaderProps = {
  children?: React.ReactNode;
};

export function Loader({ children }: LoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h2 className="text-2xl text-greenDK">Chargement...</h2>
    </div>
  );
}
