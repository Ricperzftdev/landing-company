import { Icon } from "./icon.component";

export const Button = ({
  href,
  children,
  secondary = false,
  arrow = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
  arrow?: boolean;
}) => {
  return (
    <a
      href={href}
      className={`${secondary ? "btn-secondary" : "btn-primary"} whitespace-nowrap`}
    >
      {children}
      {arrow && <Icon name="arrow" className="h-4 w-4" />}
    </a>
  );
};
