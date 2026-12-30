// Everything the owner may want to change lives in this one file.
window.CONTENT = {
  name: 'Slow Broth',
  phone: '(555) 014-0188',
  address: '214 Harbor Street',
  timeZone: 'America/Los_Angeles',
  currency: '$',
  // 0 = Sunday. null = closed. Times are 24-hour.
  hours: {
    0: ['12:00', '21:00'],
    1: null,
    2: ['17:00', '22:00'],
    3: ['17:00', '22:00'],
    4: ['17:00', '22:00'],
    5: ['12:00', '23:00'],
    6: ['12:00', '23:00'],
  },
  // tags: v = vegetarian, s = spicy, g = gluten free. broth = colour of the small bowl.
  menu: [
    {
      title: 'Bowls',
      dishes: [
        { name: 'House shoyu', price: 16, broth: '#C9731F', text: 'Chicken broth, dark soy, roast pork, soft egg, nori' },
        { name: 'Red miso', price: 17, broth: '#D8401F', tags: 's', text: 'Fermented chilli, ground pork, sweetcorn, spring onion' },
        { name: 'Shiitake and kombu', price: 15, broth: '#8A5A2B', tags: 'v', text: 'Mushroom broth, grilled leek, tofu, sesame' },
        { name: 'Yuzu salt', price: 17, broth: '#F0C75A', text: 'Clear chicken broth, yuzu peel, bamboo shoots, soft egg' },
        { name: 'Coconut curry', price: 16, broth: '#F09A2A', tags: 'vsg', text: 'Rice noodles, squash, Thai basil, lime' },
        { name: 'Cold sesame noodles', price: 14, broth: '#D9B382', tags: 'v', text: 'Sesame sauce, cucumber, crushed peanuts, no broth' },
      ],
    },
    {
      title: 'Small plates',
      dishes: [
        { name: 'Pork and chive dumplings', price: 9, text: 'Six, pan-fried, black vinegar' },
        { name: 'Smashed cucumber', price: 6, tags: 'vsg', text: 'Garlic, chilli oil, sesame' },
        { name: 'Crisp tofu', price: 8, tags: 'vg', text: 'Salt, pepper, pickled ginger' },
      ],
    },
    {
      title: 'Drinks',
      dishes: [
        { name: 'Cold barley tea', price: 4, tags: 'v', text: 'Free refills' },
        { name: 'Yuzu soda', price: 5, tags: 'vg', text: 'Made here' },
        { name: 'Draft lager', price: 7, tags: 'v', text: 'Brewed two streets away' },
      ],
    },
  ],
};
