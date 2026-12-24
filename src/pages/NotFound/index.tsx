import React from "react";
import MainTemplate from "../../templates/MainTemplates";
import Container from "../../components/Container";

function NotFound() {
  return (
    <MainTemplate>
      <Container>
        <h1>Página não encontrada!</h1>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quibusdam
          sapiente voluptas cum ullam voluptatibus nulla possimus, expedita
          maxime unde? Non praesentium consequatur necessitatibus quia ipsam
          voluptatem modi eveniet ullam? Non!
        </p>
      </Container>
    </MainTemplate>
  );
}

export default NotFound;
