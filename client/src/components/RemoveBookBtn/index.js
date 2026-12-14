import React from "react";
import Button from "../Button";

function RemoveBookBtn(props) {
  return (
    <Button
      type="danger"
      className="delete-btn"
      {...props}
    >
      Delete
    </Button>
  );
}

export default RemoveBookBtn;
