
import PropTypes from "prop-types";

const variants = {
  primary: `
    bg-button text-button-text border border-transparent
    hover:bg-button/80
    shadow-sm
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
    hover:underline hover:underline-offset-4
    px-2
  `,
};

const sizes = {
  sm: "px-4 py-2 text-xs min-h-9",
  md: "px-6 py-3 text-sm min-h-11",
  lg: "px-8 py-3.5 text-base min-h-12",
};

function Button({
  icon: Icon,
  text,
  type = "button",
  variant = "primary",
  size = "md",
  onClick,
  disabled = false,
  loading = false,
  fullWidth = true,
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`
        inline-flex justify-center items-center gap-2
        rounded-xl font-sans font-medium
        cursor-pointer select-none
        transition-all duration-200 ease-in-out
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-accent
        focus-visible:ring-offset-2
        focus-visible:ring-offset-primary
        active:scale-[0.98]
        disabled:opacity-50
        disabled:cursor-not-allowed
        disabled:pointer-events-none
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : "w-fit"}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <span
          className="w-4 h-4 rounded-full border-2 border-current
            border-r-transparent animate-spin"
          aria-hidden="true"
        />
      ) : (
        Icon && (
          <Icon
            size={18}
            className="shrink-0"
            aria-hidden="true"
          />
        )
      )}

      <span>{loading ? "Aguarde..." : text}</span>
    </button>
  );
}

Button.propTypes = {
  icon: PropTypes.elementType,
  text: PropTypes.string.isRequired,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  variant: PropTypes.oneOf([
    "primary",
    "secondary",
    "outline",
    "ghost",
    "danger",
    "link",
  ]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  fullWidth: PropTypes.bool,
  className: PropTypes.string,
};

export default Button;