/** Licensing data for third-party images. Rendered on /bildnachweise/ and as captions. */
export type Credit = { file: string; title: string; author: string; license: string; licenseUrl?: string; source: string };

export const credits: Record<string, Credit> = {
  'ostsee-strand-dierhagen': {
    file: 'ostsee-strand-dierhagen.jpg',
    title: 'Ostseestrand bei Dierhagen',
    author: 'Nikater',
    license: 'Gemeinfrei (Public Domain)',
    source: 'https://commons.wikimedia.org/wiki/File:Dierhagen,_Strand12.jpg',
  },
  'ostsee-himmel-dierhagen': {
    file: 'ostsee-himmel-dierhagen.jpg',
    title: 'Ostsee bei Dierhagen',
    author: 'Nikater',
    license: 'Gemeinfrei (Public Domain)',
    source: 'https://commons.wikimedia.org/wiki/File:Dierhagen,_Strand04.jpg',
  },
  'saaler-bodden-ribnitz': {
    file: 'saaler-bodden-ribnitz.jpg',
    title: 'Saaler Bodden bei Ribnitz',
    author: 'Erell',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Saaler_Bodden_Ribnitz_01.JPG',
  },
  'segeln-saaler-bodden': {
    file: 'segeln-saaler-bodden.jpg',
    title: 'Segeln auf dem Saaler Bodden',
    author: 'Matti Blume',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Europe,_Saaler_Bodden,_Ribnitz-Damgarten_(P1060727).jpg',
  },
  'boddenlandschaft-saaler-bodden': {
    file: 'boddenlandschaft-saaler-bodden.jpg',
    title: 'Neuendorfer Bülten im Saaler Bodden',
    author: 'JoachimKohler-HB',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Neuendorfer_B%C3%BClten_im_Saaler_Bodden.jpg',
  },
  'deutsches-bernsteinmuseum': {
    file: 'deutsches-bernsteinmuseum.jpg',
    title: 'Deutsches Bernsteinmuseum Ribnitz-Damgarten',
    author: 'Museumsfotograf',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Deutsches_Bernsteinmuseum_01.jpg',
  },
};
