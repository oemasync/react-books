import React from "react";
import PropTypes from "prop-types";

// Exporting the Container, Row, and Col components from this file

// This Container component allows us to use a bootstrap container without worrying about class names
export function Container({ fluid, children }) {
  return <div className={`container${fluid ? "-fluid" : ""}`}>{children}</div>;
}

// This Row component lets us use a bootstrap row without having to think about class names
export function Row({ fluid, children }) {
  return <div className={`row${fluid ? "-fluid" : ""}`}>{children}</div>;
}

// This Col component lets us size bootstrap columns with less syntax
// e.g. <Col size="md-12"> instead of <div className="col-md-12">
export function Col({ size, children }) {
  return (
    <div
      className={(size || "")
        .split(" ")
        .map((size) => "col-" + size)
        .join(" ")}
    >
      {children}
    </div>
  );
}

Container.propTypes = {
  fluid: PropTypes.bool,
  children: PropTypes.node,
};

Container.defaultProps = {
  fluid: false,
  children: null,
};

Row.propTypes = {
  fluid: PropTypes.bool,
  children: PropTypes.node,
};

Row.defaultProps = {
  fluid: false,
  children: null,
};

Col.propTypes = {
  size: PropTypes.string,
  children: PropTypes.node,
};

Col.defaultProps = {
  size: "",
  children: null,
};
