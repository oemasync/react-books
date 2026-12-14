import React from "react";
import PropTypes from "prop-types";
import "./style.css";

function Thumbnail({ src, alt }) {
  return <img className="thumbnail" src={src} alt={alt} />;
}

Thumbnail.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string,
};

Thumbnail.defaultProps = {
  src: "",
  alt: "",
};

export default Thumbnail;
