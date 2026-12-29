// Colors from globals.css (satori can't read CSS variables)
export const ogColors = {
  text: "#231f20",
  panel: "#e3f2fb",
  highlight: "#ffea82",
};

// Thickens Playfair's hairlines, which fade away when the image is shown
// about 360px wide (LinkedIn)
export const headingStroke = (fontSize: number) =>
  `${fontSize * 0.018}px ${ogColors.text}`;
