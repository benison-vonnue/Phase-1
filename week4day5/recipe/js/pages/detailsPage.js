export const DetailsPage = ({ id }) => {
  const p = document.createElement("p");
  p.textContent = `This is a detail page of ${id}`;
  return p;
};
