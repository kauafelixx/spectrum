import React from 'react'
import Cards from './Cards';
import Card from './Card';
import Socio from "../assets/img/categorias-img/socios.jpg"
import Veiculos from "../assets/img/categorias-img/veiculos.jpg"
import Acessorios from "../assets/img/categorias-img/acessorios.jpg"
import Propriedades from "../assets/img/categorias-img/propriedades.jpg"
import ItensPremium from "../assets/img/categorias-img/itens-vip.jpg"
import Coins from "../assets/img/categorias-img/coins.jpg"

function Categorias() {
  return (
      <div>
      <h2>Categorias</h2>
      <Cards>
        <Card title="Sócios" image={Socio} />
        <Card title="Veículos" image={Veiculos} />
        <Card title="Acessórios" image={Acessorios} />
        <Card title="Propriedades" image={Propriedades} />
        <Card title="Itens VIP" image={ItensPremium} />
        <Card title="Spec Coins" image={Coins} />
      </Cards>
    </div>
  )
}

export default Categorias