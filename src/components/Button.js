export function Button({
  as = "button",
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const Component = as;
  const classes = `button button--${variant} ${className}`.trim();

  if (Component === "a") {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type="button" {...props}>
      {children}
    </button>
  );
}


