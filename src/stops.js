import houseImage from '../assets/juhas-house-v2.webp';
import outsideImage from '../assets/outside-juhas-house.webp';
import { houseWords } from './houseWords.js';
import { outsideWords } from './outsideWords.js';

export const stops = {
  house: {
    id: 'house',
    number: 1,
    title: 'Juha’s House',
    intro: 'Juha is getting ready for the market. Explore his house and name what you find in Arabic.',
    image: houseImage,
    imageAlt: 'Juha’s wife and son sit together near the bed. A coffee cup sits on a table between two chairs.',
    sceneLabel: 'Interactive illustration of Juha’s house',
    wordsTitle: 'Room words',
    words: houseWords,
    area: 'room',
    successTitle: 'Ready to go!',
    successText: 'You’ve learned all ten words in Juha’s house.',
    next: 'story',
    nextLabel: 'Continue the story',
  },
  outside: {
    id: 'outside',
    number: 2,
    title: 'Outside Juha’s House',
    intro: 'Step into the lane and name the people, animals, and things you find in Arabic.',
    image: outsideImage,
    imageAlt: 'A village lane with a donkey, chickens, a boy and girl, a cat, a dog, and birds perched in a leafy tree.',
    sceneLabel: 'Interactive illustration of the lane outside Juha’s house',
    wordsTitle: 'Outside words',
    words: outsideWords,
    area: 'stop',
    successTitle: 'Lane explored!',
    successText: 'You’ve learned all eleven words outside Juha’s house.',
    next: 'map',
    nextLabel: 'Back to the map',
  },
};
