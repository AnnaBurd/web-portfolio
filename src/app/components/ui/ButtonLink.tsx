import Link from "next/link";
import styles from "./Button.module.css";

type Props = {
  children: React.ReactNode;
  href?: string;
  kind?: "primary" | "secondary";
  className?: string;
  // Umami custom event name, tracked on click
  umamiEvent?: string;
};

const ButtonLink: React.FC<Props> = ({
  children,
  kind = "primary",
  href = "/#",
  className,
  umamiEvent,
}) => {
  const classes = `${styles.button} ${
    kind === "secondary" ? styles["button--secondary"] : ""
  } ${className ? className : ""}`;

  // External links open in a new tab, same as in Link.tsx
  if (href.startsWith("http"))
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        data-umami-event={umamiEvent}
      >
        {children}
      </a>
    );

  return (
    <Link href={href} className={classes} data-umami-event={umamiEvent}>
      {children}
    </Link>
  );
};

export default ButtonLink;
