import { isEqual } from "lodash-es";

let mainCursor;

const lerp = (a, b, n) => {
  if (Math.round(a) === b) {
    return b;
  }
  return (1 - n) * a + n * b;
};

const getStyle = (el, attr) => {
  try {
    return window.getComputedStyle ? window.getComputedStyle(el)[attr] : el.currentStyle[attr];
  } catch (error) {
    console.error(error);
  }
  return false;
};

const cursorInit = () => {
  mainCursor?.destroy?.();
  mainCursor = new Cursor();
  return mainCursor;
};

class Cursor {
  constructor() {
    this.pos = {
      curr: null,
      prev: null,
    };
    this.pt = [];
    this.rafId = null;
    this.create();
    this.init();
  }

  move(left, top) {
    this.cursor.style.left = `${left}px`;
    this.cursor.style.top = `${top}px`;
  }

  create() {
    if (!this.cursor) {
      this.cursor = document.createElement("div");
      this.cursor.id = "cursor";
      this.cursor.classList.add("xs-hidden");
      this.cursor.classList.add("hidden");
      document.body.append(this.cursor);
    }

    const elements = document.getElementsByTagName("*");
    for (let i = 0; i < elements.length; i++) {
      if (getStyle(elements[i], "cursor") === "pointer") {
        this.pt.push(elements[i].outerHTML);
      }
    }

    this.scr = document.createElement("style");
    this.scr.innerHTML = `* {cursor: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8' width='10px' height='10px'><circle cx='4' cy='4' r='4' fill='white' /></svg>") 4 4, auto !important}`;
    document.body.appendChild(this.scr);
  }

  init() {
    this.handleMouseMove = (event) => {
      if (this.pos.curr === null) {
        this.move(event.clientX - 8, event.clientY - 8);
      }

      this.pos.curr = {
        x: event.clientX - 8,
        y: event.clientY - 8,
      };
      this.cursor.classList.remove("hidden");
      this.render();
    };
    this.handleMouseEnter = () => this.cursor.classList.remove("hidden");
    this.handleMouseLeave = () => this.cursor.classList.add("hidden");
    this.handleMouseDown = () => this.cursor.classList.add("active");
    this.handleMouseUp = () => this.cursor.classList.remove("active");

    document.addEventListener("mousemove", this.handleMouseMove);
    document.addEventListener("mouseenter", this.handleMouseEnter);
    document.addEventListener("mouseleave", this.handleMouseLeave);
    document.addEventListener("mousedown", this.handleMouseDown);
    document.addEventListener("mouseup", this.handleMouseUp);
  }

  render() {
    if (!this.pos.curr) {
      return;
    }

    if (this.pos.prev) {
      this.pos.prev.x = lerp(this.pos.prev.x, this.pos.curr.x, 0.35);
      this.pos.prev.y = lerp(this.pos.prev.y, this.pos.curr.y, 0.35);
      this.move(this.pos.prev.x, this.pos.prev.y);
    } else {
      this.pos.prev = { ...this.pos.curr };
    }

    if (!isEqual(this.pos.curr, this.pos.prev)) {
      this.rafId = requestAnimationFrame(() => this.render());
    }
  }

  destroy() {
    document.removeEventListener("mousemove", this.handleMouseMove);
    document.removeEventListener("mouseenter", this.handleMouseEnter);
    document.removeEventListener("mouseleave", this.handleMouseLeave);
    document.removeEventListener("mousedown", this.handleMouseDown);
    document.removeEventListener("mouseup", this.handleMouseUp);

    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
    this.scr?.remove?.();
    this.cursor?.remove?.();
    this.pos = {
      curr: null,
      prev: null,
    };
  }
}

export default cursorInit;
