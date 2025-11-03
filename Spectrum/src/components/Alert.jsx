import { useEffect, useRef } from "react";

function Alert() {
  const alertRef = useRef(null);

  useEffect(() => {
    const alertElement = alertRef.current;
    let lastScroll = 0;

    const onScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll) {
        alertElement.classList.add("hidden");
      } else {
        alertElement.classList.remove("hidden");
      }

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="alert" ref={alertRef}>
      DESCONTO EXCLUSIVO DE PRÉ-VENDA, TODOS ITENS COM 15%OFF NO PIX
    </div>
  );
}

export default Alert;
