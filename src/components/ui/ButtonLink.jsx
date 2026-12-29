
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const variants = {
  primary: `
    bg-button text-button-text border border-transparent
    hover:bg-button/80 shadow-sm
  `,

  secondary: `
    bg-button/10 text-primary border border-button/30
    hover:bg-button/20
  `,

  outline: `
    bg-transparent text-primary border border-button/50
    hover:bg-button/10
  `,

  ghost: `
    bg-transparent text-primary border border-transparent
    hover:bg-button/10
  `,

  danger: `
    bg-red-600 text-white border border-transparent
    hover:bg-red-700
  `,

  link: `
    bg-transparent text-accent border border-transparent
    hover:underline hover:underline-offset-4 px-2
  `,
};

const sizes = {
  sm: "px-4 py-2 text-xs min-h-9",
  md: "px-6 py-3 text-sm min-h-11",
  lg: "px-8 py-3.5 text-base min-h-12",
};

function ButtonLink({
  icon: Icon,
  text,
  link = "#",
  variant = "primary",
  size = "md",
  external = false,
  fullWidth = false,
  disabled = false,
  className = "",
  ...props
}) {
  const classes = `
    inline-flex justify-center items-center gap-2
    rounded-xl font-sans font-medium
    transition-all duration-200 ease-in-out
    focus-visible:outline-none
    focus-visible:ring-2 focus-visible:ring-accent
    focus-visible:ring-offset-2
    focus-visible:ring-offset-primary
    active:scale-[0.98]
    ${variants[variant]}
    ${sizes[size]}
    ${fullWidth ? "w-full" : "w-fit"}
    ${disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"}
    ${className}
  `;

  const content = (
    <>
      {Icon && (
        <Icon
          size={18}
          className="shrink-0"
          aria-hidden="true"
        />
      )}
      <span>{text}</span>
    </>
  );

  if (external) {
    return (
      <a
        href={disabled ? undefined : link}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={disabled || undefined}
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      to={link}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      onClick={disabled ? (event) => event.preventDefault() : undefined}
      className={classes}
      {...props}
    >
      {content}
    </Link>
  );
}

ButtonLink.propTypes = {
  icon: PropTypes.elementType,
  text: PropTypes.string.isRequired,
  link: PropTypes.string,
  variant: PropTypes.oneOf([
    "primary",
    "secondary",
    "outline",
    "ghost",
    "danger",
    "link",
  ]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  external: PropTypes.bool,
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
};

export default ButtonLink;