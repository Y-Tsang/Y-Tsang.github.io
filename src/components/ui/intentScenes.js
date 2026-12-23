import expression from '../../assets/images/intent/expression.jpg';
import infrastructure from '../../assets/images/intent/infrastructure.jpg';
import negotiation from '../../assets/images/intent/negotiation.jpg';
import society from '../../assets/images/intent/society.jpg';

export const overview = {
  id: null,
  image: society,
  alt: 'One person, a group of four, and a green city plaza joined by one stream of light',
  streams: [
    { color: '#ffffff', points: [[300, 306], [362, 322], [437, 347], [512, 337], [587, 344], [650, 350], [725, 344], [800, 340], [875, 325], [962, 321], [1062, 331], [1144, 360]] },
    { color: '#fff0b8', points: [[519, 306], [575, 319], [637, 356], [700, 362], [737, 344]] },
    { color: '#ffe3c4', points: [[950, 425], [931, 456], [987, 481], [1087, 500], [1187, 500], [1200, 475], [1125, 456]] },
  ],
};

export const scenes = [
  {
    id: 'expression',
    image: expression,
    alt: 'A woman reaches out as tangled threads of light around her become one clear ribbon',
    spotlight: 'linear-gradient(to right, transparent 30%, #000 38%)',
    streams: [
      { color: '#ffffff', points: [[637, 285], [700, 295], [762, 322], [819, 331], [875, 326], [950, 297], [1037, 272], [1125, 275], [1200, 297], [1280, 335]] },
      { color: '#ffe3c4', points: [[325, 260], [380, 322], [450, 300], [500, 247], [560, 262], [631, 282]] },
    ],
  },
  {
    id: 'negotiation',
    image: negotiation,
    alt: 'Four people in discussion, with threads of light partly woven together between them',
    spotlight: 'linear-gradient(to right, #000 27%, transparent 34%, transparent 63%, #000 71%)',
    streams: [
      { color: '#d6ecff', points: [[503, 278], [565, 272], [628, 296], [690, 332], [773, 312]] },
      { color: '#fff0b8', points: [[482, 301], [554, 330], [628, 330], [690, 301], [741, 280], [799, 272]] },
      { color: '#d3ffdc', points: [[794, 304], [731, 317], [679, 337], [628, 322], [575, 291]] },
    ],
  },
  {
    id: 'infrastructure',
    image: infrastructure,
    alt: 'Strangers in a city plaza linked by lines of light running through the ground, bridge, and buildings',
    spotlight: 'linear-gradient(to right, #000 59%, transparent 67%)',
    streams: [
      { color: '#ffffff', points: [[337, 323], [500, 305], [650, 298], [800, 307], [950, 342]] },
      { color: '#d6f0ff', points: [[587, 398], [650, 430], [587, 473], [475, 517], [312, 517]] },
      { color: '#fff0c2', points: [[875, 436], [950, 486], [1075, 530], [1112, 511], [1062, 467], [950, 448]] },
    ],
  },
];
