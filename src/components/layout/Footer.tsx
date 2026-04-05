export function Footer(): React.ReactElement {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 border-t border-border">
      <p className="text-center text-[12px] text-gray tracking-wide">
        {year} @blizo22. Fullstack Developer.
      </p>
    </footer>
  );
}
