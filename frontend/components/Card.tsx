interface CardProps {
  children: React.ReactNode;
  className?: string;
  as?: "article" | "div" | "section";
}

export default function Card({
  children,
  className = "",
  as: Component = "article",
}: CardProps) {
  return (
    <Component className={`card p-6 flex flex-col gap-4 ${className}`}>
      {children}
    </Component>
  );
}
