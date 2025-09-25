import React from "react";
import PropTypes from "prop-types";

const Square = props => {
  return (
    <button
      className={props.highlightWinSquares}
      onClick={props.updateStateOnClick}
    >
      {props.value}
    </button>
  );
};

Square.propTypes = {
  highlightWinSquares: PropTypes.string,
  updateStateOnClick: PropTypes.func.isRequired,
  value: PropTypes.string
};

export default Square;
