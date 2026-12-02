import hobbies from '@/assets/photos/dept-hobbies.jpg';
import homeGarden from '@/assets/photos/dept-home-garden.jpg';
import kitchen from '@/assets/photos/dept-kitchen.jpg';
import money from '@/assets/photos/dept-money.jpg';
import travel from '@/assets/photos/dept-travel.jpg';
import work from '@/assets/photos/dept-work.jpg';

export type DeptPhoto = { src: string; alt: string; width: number; height: number; position?: string };

// Foto real no cabeçalho de cada departamento (créditos em src/assets/photos/CREDITS.md).
export const deptPhotos: Record<string, DeptPhoto> = {
  money: {
    src: money,
    alt: 'A calculator, coins, a pen and reading glasses on a printed budget sheet',
    width: 1024,
    height: 683,
    position: 'object-[40%_50%]',
  },
  kitchen: {
    src: kitchen,
    alt: 'Hands slicing cherry tomatoes on a wooden board, with a cookbook, eggs and vegetables around it',
    width: 1024,
    height: 675,
  },
  'home-garden': {
    src: homeGarden,
    alt: 'Basil and thyme growing in terracotta pots in a sunny garden corner',
    width: 1024,
    height: 719,
  },
  work: {
    src: work,
    alt: 'A laptop, a grid notebook with a pen and two hardback folders on a dark desk',
    width: 1024,
    height: 659,
  },
  travel: {
    src: travel,
    alt: 'A stack of old suitcases with hotel stickers and leather straps',
    width: 1024,
    height: 683,
  },
  hobbies: {
    src: hobbies,
    alt: 'Close-up of coloured pencil tips on a wooden table',
    width: 1024,
    height: 683,
    position: 'object-[35%_50%]',
  },
};
