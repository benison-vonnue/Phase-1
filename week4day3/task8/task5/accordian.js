export const init = () => {
  const faqs = document.querySelectorAll(".faq");

  faqs.forEach((each) => {
    const accordian = each.querySelector(".accordian");
    const p = each.querySelector("p");
    accordian.addEventListener("click", () => {
      p.classList.toggle("accordian-open");
    });
  });
};
