import { MenuItem, Promotion } from '../context/AppContext'

import baiaoDeDoisImage from '../../assets/baiao-de-dois.png'
import carneDeSolImage from '../../assets/carne-de-sol.png'
import buchadaImage from '../../assets/buchada.png'
import mocotoImage from '../../assets/mocoto.png'
import sarapatelImage from '../../assets/sarapatel.png'
import macaxeiraFritaImage from '../../assets/macaxeira-frita.png'
import queijoCoalhoImage from '../../assets/queijo-coalho.png'
import pacocaCarneSolImage from '../../assets/pacoca-carne-sol.png'
import cajuinaImage from '../../assets/cajuina.png'
import sucoUmbuImage from '../../assets/suco-umbu.png'
import cartolaImage from '../../assets/cartola.png'
import boloDeRoloImage from '../../assets/bolo-de-rolo.png'
import frangoCabidelaImage from '../../assets/frango-cabidela.png'
import moquecaBaianaImage from '../../assets/moqueca-baiana.png'
import acarajeImage from '../../assets/acaraje.png'
import boboCamaraoImage from '../../assets/bobo-camarao.png'

import promoBaiaoImage from '../../assets/promo-baiao.png'
import promoComboImage from '../../assets/promo-combo.png'
import promoSobremesaImage from '../../assets/promo-sobremesa.png'

export const locations = [
  {
    id: 'loc1',
    name: 'Centro - Recife',
    address: 'Rua do Bom Jesus, 123 - Recife, PE',
  },
  {
    id: 'loc2',
    name: 'Boa Viagem',
    address: 'Av. Boa Viagem, 456 - Recife, PE',
  },
  {
    id: 'loc3',
    name: 'Salvador Shopping',
    address: 'Shopping da Bahia - Salvador, BA',
  },
]

export const menuItems: MenuItem[] = [
  {
    id: 'm1',
    name: 'Baião de Dois',
    description:
      'Arroz com feijão verde, queijo coalho, carne de sol e temperos regionais.',
    price: 32.9,
    category: 'Pratos Principais',
    image: baiaoDeDoisImage,
    locationId: 'loc1',
  },
  {
    id: 'm2',
    name: 'Carne de Sol com Macaxeira',
    description:
      'Carne de sol acompanhada de macaxeira cozida, farofa e manteiga de garrafa.',
    price: 38.9,
    category: 'Pratos Principais',
    image: carneDeSolImage,
    locationId: 'loc1',
  },
  {
    id: 'm3',
    name: 'Buchada de Bode',
    description:
      'Receita tradicional nordestina preparada com temperos fortes e sabor marcante.',
    price: 42.9,
    category: 'Pratos Principais',
    image: buchadaImage,
    locationId: 'loc1',
  },
  {
    id: 'm4',
    name: 'Mocotó',
    description:
      'Ensopado encorpado de mocotó com legumes, cheiro-verde e temperos da casa.',
    price: 36.9,
    category: 'Pratos Principais',
    image: mocotoImage,
    locationId: 'loc1',
  },
  {
    id: 'm5',
    name: 'Sarapatel',
    description:
      'Prato típico de sabor intenso, preparado lentamente com temperos regionais.',
    price: 34.9,
    category: 'Pratos Principais',
    image: sarapatelImage,
    locationId: 'loc1',
  },
  {
    id: 'm6',
    name: 'Macaxeira Frita',
    description:
      'Macaxeira crocante por fora e macia por dentro, servida com molho da casa.',
    price: 18.9,
    category: 'Entradas',
    image: macaxeiraFritaImage,
    locationId: 'loc1',
  },
  {
    id: 'm7',
    name: 'Queijo Coalho Grelhado',
    description:
      'Queijo coalho grelhado na chapa, finalizado com melaço de cana.',
    price: 22.9,
    category: 'Entradas',
    image: queijoCoalhoImage,
    locationId: 'loc1',
  },
  {
    id: 'm8',
    name: 'Paçoca de Carne de Sol',
    description:
      'Carne de sol desfiada com farinha de mandioca, cebola roxa e cheiro-verde.',
    price: 24.9,
    category: 'Entradas',
    image: pacocaCarneSolImage,
    locationId: 'loc1',
  },
  {
    id: 'm9',
    name: 'Cajuína',
    description:
      'Bebida tradicional nordestina feita a partir do caju, leve e refrescante.',
    price: 8.9,
    category: 'Bebidas',
    image: cajuinaImage,
    locationId: 'loc1',
  },
  {
    id: 'm10',
    name: 'Suco de Umbu',
    description:
      'Suco natural de umbu, fruta típica do sertão nordestino.',
    price: 12.9,
    category: 'Bebidas',
    image: sucoUmbuImage,
    locationId: 'loc1',
  },
  {
    id: 'm11',
    name: 'Cartola',
    description:
      'Banana frita com queijo coalho, açúcar e canela.',
    price: 16.9,
    category: 'Sobremesas',
    image: cartolaImage,
    locationId: 'loc1',
  },
  {
    id: 'm12',
    name: 'Bolo de Rolo',
    description:
      'Doce tradicional pernambucano com camadas finas de massa e goiabada.',
    price: 14.9,
    category: 'Sobremesas',
    image: boloDeRoloImage,
    locationId: 'loc1',
  },
  {
    id: 'm13',
    name: 'Baião de Dois',
    description:
      'Arroz com feijão verde, queijo coalho, carne de sol e temperos regionais.',
    price: 32.9,
    category: 'Pratos Principais',
    image: baiaoDeDoisImage,
    locationId: 'loc2',
  },
  {
    id: 'm14',
    name: 'Carne de Sol com Macaxeira',
    description:
      'Carne de sol acompanhada de macaxeira cozida, farofa e manteiga de garrafa.',
    price: 38.9,
    category: 'Pratos Principais',
    image: carneDeSolImage,
    locationId: 'loc2',
  },
  {
    id: 'm15',
    name: 'Frango à Cabidela',
    description:
      'Receita nordestina tradicional com frango cozido em molho escuro e bem temperado.',
    price: 35.9,
    category: 'Pratos Principais',
    image: frangoCabidelaImage,
    locationId: 'loc2',
  },
  {
    id: 'm16',
    name: 'Moqueca Baiana',
    description:
      'Peixe fresco cozido no dendê, leite de coco, pimentões e coentro.',
    price: 45.9,
    category: 'Pratos Principais',
    image: moquecaBaianaImage,
    locationId: 'loc3',
  },
  {
    id: 'm17',
    name: 'Acarajé Completo',
    description:
      'Bolinho de feijão-fradinho frito no dendê, servido com vatapá, caruru e camarão.',
    price: 28.9,
    category: 'Pratos Principais',
    image: acarajeImage,
    locationId: 'loc3',
  },
  {
    id: 'm18',
    name: 'Bobó de Camarão',
    description:
      'Camarões ao creme de macaxeira com dendê, leite de coco e temperos baianos.',
    price: 48.9,
    category: 'Pratos Principais',
    image: boboCamaraoImage,
    locationId: 'loc3',
  },
]

export const promotions: Promotion[] = [
  {
    id: 'p1',
    title: 'Terça Nordestina',
    description: 'Baião de Dois com 30% de desconto toda terça-feira.',
    discount: 30,
    image: promoBaiaoImage,
    validUntil: new Date('2026-12-31'),
  },
  {
    id: 'p2',
    title: 'Combo Sertanejo',
    description: 'Carne de Sol, macaxeira e bebida por um preço especial.',
    discount: 20,
    image: promoComboImage,
    validUntil: new Date('2026-12-31'),
  },
  {
    id: 'p3',
    title: 'Sobremesa em Dobro',
    description:
      'Na compra de qualquer prato principal, ganhe desconto na segunda sobremesa.',
    discount: 50,
    image: promoSobremesaImage,
    validUntil: new Date('2026-06-30'),
  },
]

export const loyaltyRewards = [
  {
    id: 'r1',
    name: 'R$ 10 de Desconto',
    pointsRequired: 100,
    description: 'Resgate R$ 10 de desconto em qualquer pedido.',
  },
  {
    id: 'r2',
    name: 'Sobremesa Grátis',
    pointsRequired: 150,
    description: 'Ganhe uma sobremesa grátis de sua escolha.',
  },
  {
    id: 'r3',
    name: 'Bebida Grátis',
    pointsRequired: 80,
    description: 'Escolha uma bebida não alcoólica grátis.',
  },
  {
    id: 'r4',
    name: 'R$ 25 de Desconto',
    pointsRequired: 250,
    description: 'Resgate R$ 25 de desconto em qualquer pedido.',
  },
  {
    id: 'r5',
    name: 'Prato Principal Grátis',
    pointsRequired: 500,
    description: 'Ganhe um prato principal grátis até R$ 40.',
  },
]