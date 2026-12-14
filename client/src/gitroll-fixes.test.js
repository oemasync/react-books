import React from "react";
import ReactDOM from "react-dom";
import { BookList, BookListItem } from "./components/BookList";
import Button from "./components/Button";
import { Container, Row, Col } from "./components/Grid";
import Thumbnail from "./components/Thumbnail";
import RemoveBookBtn from "./components/RemoveBookBtn";

function render(el) {
  const div = document.createElement("div");
  document.body.appendChild(div);
  ReactDOM.render(el, div);
  return div;
}

it("renders BookListItem with validated props", () => {
  const div = render(
    <BookList>
      <BookListItem
        thumbnail="https://example.com/a.jpg"
        title="A Title"
        authors={["Ann Author"]}
        synopsis="A synopsis"
        link="https://example.com/book"
      />
    </BookList>
  );
  expect(div.textContent).toContain("A Title");
  expect(div.textContent).toContain("Ann Author");
  const img = div.querySelector("img.thumbnail");
  expect(img).not.toBeNull();
  expect(img.getAttribute("src")).toBe("https://example.com/a.jpg");
  expect(img.getAttribute("alt")).toBe("");
});

it("renders Button, Grid components and RemoveBookBtn", () => {
  const onClick = jest.fn();
  const div = render(
    <Container fluid>
      <Row>
        <Col size="md-12">
          <Button type="primary" className="extra" onClick={onClick}>
            Go
          </Button>
          <RemoveBookBtn onClick={onClick} />
        </Col>
      </Row>
    </Container>
  );
  expect(div.querySelector(".container-fluid")).not.toBeNull();
  expect(div.querySelector(".col-md-12")).not.toBeNull();
  const buttons = div.querySelectorAll("button");
  expect(buttons.length).toBe(2);
  expect(buttons[0].getAttribute("role")).toBeNull();
  buttons[0].click();
  expect(onClick).toHaveBeenCalled();
});

it("Thumbnail defaults src/alt when omitted", () => {
  const div = render(<Thumbnail />);
  const img = div.querySelector("img.thumbnail");
  expect(img).not.toBeNull();
  expect(img.getAttribute("alt")).toBe("");
});
