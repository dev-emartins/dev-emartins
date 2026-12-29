import { Menu, X } from "lucide-react";
import PropTypes from "prop-types";

function MenuToggle({ isOpen, onClick, className = '' }) {
  return (
    <button
      className={`
        md:hidden p-1.5 text-2xl rounded-full transition-colors 
        hover:bg-button/10 cursor-pointer ${className}
      `}
      onClick={ onClick }
      aria-label={ isOpen ? 'Fechar menu' : 'Abrir menu' }
    >
      { isOpen ? <X size={24} /> : <Menu size={24}/> }
    </button>
  );
}

MenuToggle.prototype = {
  isOpen: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
  className: PropTypes.string
};

export default MenuToggle;