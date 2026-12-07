export interface QuizOption {
  label: string;
  picture: string;
  weights: Partial<Record<'social' | 'active' | 'structure' | 'nature' | 'spiritual' | 'family', number>>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export const adultQuiz: QuizQuestion[] = [
  {
    id: 'restore',
    prompt: 'After a hard week, what sounds most like recovery?',
    options: [
      { label: 'A long meal with the same people', picture: 'table', weights: { social: 2, family: 2 } },
      { label: 'A walk with nobody talking', picture: 'path', weights: { nature: 2, active: 1 } },
      { label: 'A quiet room and a finished task', picture: 'home', weights: { structure: 2 } },
    ],
  },
  {
    id: 'morning',
    prompt: 'The morning that suits you is closer to which?',
    options: [
      { label: 'A set order: wash, move, eat', picture: 'sun', weights: { structure: 2, active: 1 } },
      { label: 'Whatever the day asks, in its own time', picture: 'wind', weights: { structure: 0, active: 0 } },
      { label: 'Out of the house before the heat', picture: 'mountain', weights: { nature: 2, active: 2 } },
    ],
  },
  {
    id: 'people',
    prompt: 'Where do you want other people in a good day?',
    options: [
      { label: 'In the middle. The day is the company.', picture: 'hands', weights: { social: 2, family: 1 } },
      { label: 'At the edges. I like people, then I like a door that closes.', picture: 'circle', weights: { social: 1 } },
      { label: 'Mostly not. Solitude is the point.', picture: 'leaf', weights: { social: 0, nature: 1 } },
    ],
  },
  {
    id: 'body',
    prompt: 'What does your body ask for when you are well?',
    options: [
      { label: 'To move until I am usefully tired', picture: 'path', weights: { active: 2 } },
      { label: 'To be still without guilt', picture: 'wind', weights: { active: 0 } },
      { label: 'A mix, but outdoors if I can', picture: 'forest', weights: { active: 1, nature: 2 } },
    ],
  },
  {
    id: 'meaning',
    prompt: 'A reason to get up that you trust is closer to:',
    options: [
      { label: 'Someone who needs me', picture: 'hands', weights: { family: 2, social: 1 } },
      { label: 'A craft or duty I am getting better at', picture: 'seed', weights: { structure: 1, active: 1 } },
      { label: 'A practice of prayer, silence, or remembrance', picture: 'star', weights: { spiritual: 2 } },
    ],
  },
  {
    id: 'city',
    prompt: 'Which setting steadies you?',
    options: [
      { label: 'Streets, shops, a known tea stall', picture: 'path', weights: { social: 1 } },
      { label: 'Trees, water, or a terrace garden', picture: 'leaf', weights: { nature: 2 } },
      { label: 'Either, if the people are right', picture: 'table', weights: { family: 2, social: 1 } },
    ],
  },
  {
    id: 'food',
    prompt: 'The best part of a meal is:',
    options: [
      { label: 'The talk after the food is gone', picture: 'table', weights: { social: 2, family: 1 } },
      { label: 'Cooking with care, even for one', picture: 'hearth', weights: { structure: 1 } },
      { label: 'Eating simply and stopping before I am stuffed', picture: 'bowl', weights: { structure: 1 } },
    ],
  },
  {
    id: 'work',
    prompt: 'At the end of a work or study day, you want:',
    options: [
      { label: 'A hard line. It is over.', picture: 'sun', weights: { structure: 2 } },
      { label: 'To keep going if the work matters', picture: 'lantern', weights: { structure: 1, active: 1 } },
      { label: 'To forget the day entirely', picture: 'wave', weights: { active: 0 } },
    ],
  },
  {
    id: 'help',
    prompt: 'Helping feels right when it is:',
    options: [
      { label: 'Shoulder to shoulder on a real job', picture: 'hands', weights: { social: 2, active: 1, family: 1 } },
      { label: 'Quiet and unseen', picture: 'seed', weights: { spiritual: 1 } },
      { label: 'A gift of time at home', picture: 'home', weights: { family: 2 } },
    ],
  },
  {
    id: 'hard',
    prompt: 'When something breaks, you reach first for:',
    options: [
      { label: 'A plan and the next small step', picture: 'path', weights: { structure: 2, active: 1 } },
      { label: 'Someone to sit with', picture: 'hearth', weights: { social: 2, family: 1 } },
      { label: 'Letting the feeling be, without fixing it yet', picture: 'leaf', weights: { spiritual: 1 } },
    ],
  },
  {
    id: 'screen',
    prompt: 'Phones in your ideal evening are:',
    options: [
      { label: 'In another room', picture: 'circle', weights: { structure: 2, family: 1 } },
      { label: 'How I see the people I miss', picture: 'star', weights: { social: 1 } },
      { label: 'Not a moral issue. I just want a walk.', picture: 'mountain', weights: { nature: 2, active: 1 } },
    ],
  },
  {
    id: 'sacred',
    prompt: 'Religious or spiritual life in this course should be:',
    options: [
      { label: 'Central. Do not translate it away.', picture: 'star', weights: { spiritual: 2, family: 1 } },
      { label: 'Interesting, but I want a secular door', picture: 'book', weights: { spiritual: 0, structure: 1 } },
      { label: 'Beside the point. I came for habits.', picture: 'seed', weights: { structure: 1 } },
    ],
  },
  {
    id: 'child',
    prompt: 'If a child is in the house, a good practice is one that:',
    options: [
      { label: 'We can do together without a lecture', picture: 'kolam', weights: { family: 2, social: 1 } },
      { label: 'Gives the teenager a choice', picture: 'path', weights: { family: 1 } },
      { label: 'I can do alone in ten minutes', picture: 'tea', weights: { structure: 1 } },
    ],
  },
  {
    id: 'weather',
    prompt: 'Chennai heat changes your plan by:',
    options: [
      { label: 'Moving the walk to dawn or dusk', picture: 'sun', weights: { nature: 2, active: 1 } },
      { label: 'Staying in and making the room pleasant', picture: 'hearth', weights: { family: 1 } },
      { label: 'It does not. I will push through.', picture: 'mountain', weights: { active: 2, structure: 1 } },
    ],
  },
  {
    id: 'learn',
    prompt: 'When a practice comes from someone else’s culture, you would rather:',
    options: [
      { label: 'Learn about it and not copy a ceremony', picture: 'book', weights: { spiritual: 1 } },
      { label: 'Try a clearly labelled, secular neighbour of it', picture: 'seed', weights: { structure: 1 } },
      { label: 'Skip it unless it already belongs to my people', picture: 'home', weights: { family: 1 } },
    ],
  },
  {
    id: 'time',
    prompt: 'The time you can honestly give on a weekday is:',
    options: [
      { label: 'Ten minutes, and I will protect them', picture: 'lantern', weights: { structure: 2 } },
      { label: 'An hour if it includes people I love', picture: 'table', weights: { social: 2, family: 1 } },
      { label: 'Only what fits between other duties', picture: 'wind', weights: { family: 1 } },
    ],
  },
  {
    id: 'beauty',
    prompt: 'Beauty that moves you is closer to:',
    options: [
      { label: 'Something worn, repaired, or handmade', picture: 'bowl', weights: { structure: 1 } },
      { label: 'Weather, plants, and the sea', picture: 'wave', weights: { nature: 2 } },
      { label: 'A room full of people who are glad', picture: 'hearth', weights: { social: 2 } },
    ],
  },
  {
    id: 'enough',
    prompt: '“Enough” sounds like:',
    options: [
      { label: 'A relief. I want less to manage.', picture: 'home', weights: { structure: 1 } },
      { label: 'A risk. We are still building security.', picture: 'seed', weights: { family: 1 } },
      { label: 'A shared decision, not a solo aesthetic', picture: 'hands', weights: { social: 1, family: 2 } },
    ],
  },
  {
    id: 'service',
    prompt: 'Service, for you, is mainly:',
    options: [
      { label: 'Religious or duty-bound', picture: 'star', weights: { spiritual: 2, social: 1 } },
      { label: 'Practical help for neighbours', picture: 'hands', weights: { social: 2, active: 1 } },
      { label: 'Not my word. I will just be reliable.', picture: 'path', weights: { structure: 2 } },
    ],
  },
  {
    id: 'night',
    prompt: 'A good night ends with:',
    options: [
      { label: 'A short look back at the day', picture: 'book', weights: { structure: 1, spiritual: 1 } },
      { label: 'Someone’s voice in the same room', picture: 'hearth', weights: { family: 2, social: 1 } },
      { label: 'Lights out. No project.', picture: 'circle', weights: { active: 0 } },
    ],
  },
];

export const kidsQuiz: QuizQuestion[] = [
  {
    id: 'k1',
    prompt: 'Which picture feels like a good afternoon?',
    options: [
      { label: 'A table with my people', picture: 'table', weights: { social: 2, family: 2 } },
      { label: 'A tree and a path', picture: 'forest', weights: { nature: 2, active: 1 } },
      { label: 'A quiet corner and a book', picture: 'book', weights: { structure: 1 } },
    ],
  },
  {
    id: 'k2',
    prompt: 'What do you like to make?',
    options: [
      { label: 'A pattern, like a kolam', picture: 'kolam', weights: { structure: 1, family: 1 } },
      { label: 'Something to share and eat', picture: 'bowl', weights: { social: 1, family: 1 } },
      { label: 'A fix for a broken thing', picture: 'home', weights: { structure: 2 } },
    ],
  },
  {
    id: 'k3',
    prompt: 'When you are hot and cross, what helps?',
    options: [
      { label: 'Water and a slower walk', picture: 'wave', weights: { nature: 1, active: 1 } },
      { label: 'A hug, if I want one', picture: 'hands', weights: { family: 2, social: 1 } },
      { label: 'Sitting still until it passes', picture: 'wind', weights: { active: 0 } },
    ],
  },
  {
    id: 'k4',
    prompt: 'Pick a superpower for a normal Tuesday.',
    options: [
      { label: 'Noticing small good things', picture: 'lantern', weights: { spiritual: 1 } },
      { label: 'Helping without being asked', picture: 'hands', weights: { social: 2 } },
      { label: 'Trying a hard thing in tiny steps', picture: 'mountain', weights: { active: 2, structure: 1 } },
    ],
  },
  {
    id: 'k5',
    prompt: 'Who do you want in the story?',
    options: [
      { label: 'My whole family', picture: 'home', weights: { family: 2 } },
      { label: 'One good friend', picture: 'circle', weights: { social: 2 } },
      { label: 'Just me and a pet or a plant', picture: 'leaf', weights: { nature: 1 } },
    ],
  },
  {
    id: 'k6',
    prompt: 'Which job sounds fun for ten minutes?',
    options: [
      { label: 'Draw the cup we use every day', picture: 'tea', weights: { structure: 1 } },
      { label: 'Learn the name of a bird or tree', picture: 'forest', weights: { nature: 2 } },
      { label: 'Write a thank-you to someone real', picture: 'star', weights: { social: 1, family: 1 } },
    ],
  },
  {
    id: 'k7',
    prompt: 'A party you would actually like is:',
    options: [
      { label: 'Loud and silly together', picture: 'sun', weights: { social: 2, active: 1 } },
      { label: 'A walk and an ice cream', picture: 'path', weights: { active: 1, family: 1 } },
      { label: 'Games at home', picture: 'hearth', weights: { family: 2 } },
    ],
  },
  {
    id: 'k8',
    prompt: 'When someone is sad, you would rather:',
    options: [
      { label: 'Sit near them', picture: 'hearth', weights: { social: 2, family: 1 } },
      { label: 'Make them a small gift', picture: 'seed', weights: { structure: 1, family: 1 } },
      { label: 'Tell a grown-up', picture: 'star', weights: { family: 1 } },
    ],
  },
];
