export const List = ({ data, type }: { data: string[]; type: "ul" | "ol" }) => {
  const listParent = document.createElement(type);
  data.map((each) => {
    const li = document.createElement("li");
    li.textContent = each;
    listParent.appendChild(li);
  });
  return listParent;
};
