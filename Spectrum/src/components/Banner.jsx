import { MoveRight } from "lucide-react";

function Banner() {
  return (
    <div className="banner">
      <h1>
        Saia na frente com benefícios <mark>EXCLUSIVOS!</mark>
      </h1>

      <p>
        Além de receber inúmeros benefícios para ajudar em sua jornada tu ainda
        estará ajudando o servidor a se manter ativo e inovador como sempre!
      </p>

      <a href="#">
        Ver produtos <MoveRight size={20} />
      </a>
    </div>
  );
}

export default Banner;
