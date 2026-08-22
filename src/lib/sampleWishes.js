// Sample wishes data for Examples Page and fallback demo mode

export const sampleWishes = [
  {
    slug: 'anniversary-celebration-demo',
    occasion: 'Anniversary',
    senderName: 'Rahul',
    recipientName: 'Sneha',
    title: 'Happy Anniversary ❤️',
    message: 'Every single moment with you feels like a beautiful dream I never want to wake up from. Thank you for making these past years the happiest of my life.',
    images: [
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80'
    ],
    music: {
      url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-acoustic-guitar-113271.mp3',
      filename: 'Romantic Acoustic Guitar.mp3',
      startTime: '00:00',
      autoPlayTrigger: 'After surprise reveal'
    },
    theme: 'Anniversary',
    template: 'Anniversary',
    customColors: {
      primary: '#d97706',
      secondary: '#f59e0b',
      bgStyle: 'gradient-gold',
      font: 'serif',
      buttonStyle: 'rounded-full'
    },
    story: [
      {
        id: 's1',
        title: 'Our First Met 📸',
        description: 'That sunny afternoon at the coffee house where time stood still.',
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 's2',
        title: 'First Trip Together 🌊',
        description: 'Watching the sunset on the beach and knowing you are the one.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 's3',
        title: 'Forever & Always 💕',
        description: 'Here we are, stronger, happier, and more in love than ever.',
        image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80'
      }
    ],
    timeline: [
      {
        id: 't1',
        date: 'June 2022',
        title: 'The First Hello',
        description: 'We started talking and lost track of time.',
        image: ''
      },
      {
        id: 't2',
        date: 'October 2023',
        title: 'Our First Vacation',
        description: 'Unforgettable memories in the mountains.',
        image: ''
      },
      {
        id: 't3',
        date: 'August 2026',
        title: 'Happy Anniversary!',
        description: 'Celebrating 4 wonderful years together.',
        image: ''
      }
    ],
    secretMessage: {
      enabled: true,
      title: '💌 One More Thing...',
      content: 'P.S. Pack your bags for this weekend! I booked a quiet getaway by the lake just for us two. I love you!'
    },
    surpriseReveal: {
      enabled: true,
      boxText: 'Someone prepared a heartfelt surprise for you...',
      buttonText: 'Open Your Surprise ❤️',
      countdown: true
    },
    passwordProtected: false,
    countdown: {
      enabled: true,
      targetDate: new Date(Date.now() + 86400000 * 5).toISOString(),
      title: 'Countdown to Our Anniversary Trip'
    },
    isPublic: true,
    views: 42
  },
  {
    slug: 'alex-birthday-demo',
    occasion: 'Birthday',
    senderName: 'Sarah & The Crew',
    recipientName: 'Alex',
    title: 'Happy 25th Birthday Alex! 🎂🎉',
    message: 'Wishing the brightest, funniest, and most incredible friend an unforgettable birthday! May this year bring endless adventure and success.',
    images: [
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80'
    ],
    music: {
      url: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a816ea.mp3?filename=celebration-upbeat-happy-10984.mp3',
      filename: 'Celebration Upbeat.mp3',
      startTime: '00:00',
      autoPlayTrigger: 'Immediately'
    },
    theme: 'Birthday',
    template: 'Birthday',
    customColors: {
      primary: '#ec4899',
      secondary: '#8b5cf6',
      bgStyle: 'gradient-party',
      font: 'sans',
      buttonStyle: 'rounded-xl'
    },
    story: [
      {
        id: 's1',
        title: 'Partner in Crime 🥳',
        description: 'From late night gaming sessions to spontaneous road trips.',
        image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80'
      }
    ],
    timeline: [
      {
        id: 't1',
        date: '2020',
        title: 'College Orientation',
        description: 'The day we first became roomies.',
        image: ''
      },
      {
        id: 't2',
        date: 'Today',
        title: 'Quarter Century!',
        description: 'Welcome to 25, buddy!',
        image: ''
      }
    ],
    secretMessage: {
      enabled: true,
      title: '🎁 Birthday Surprise Alert!',
      content: 'Check your doorstep at 7:00 PM tonight — your favorite chocolate cake is on its way!'
    },
    surpriseReveal: {
      enabled: true,
      boxText: 'A birthday surprise is waiting inside! 🎈',
      buttonText: 'Pop The Balloons & Open 🎂',
      countdown: true
    },
    passwordProtected: false,
    countdown: {
      enabled: false
    },
    isPublic: true,
    views: 18
  },
  {
    slug: 'maya-graduation-demo',
    occasion: 'Graduation',
    senderName: 'Proud Parents',
    recipientName: 'Maya',
    title: 'Congratulations Graduate! 🎓✨',
    message: 'We are so immensely proud of your dedication, resilience, and brilliance. Watching you walk across that stage is one of our proudest moments.',
    images: [
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80'
    ],
    music: {
      url: '',
      filename: '',
      startTime: '00:00',
      autoPlayTrigger: 'Immediately'
    },
    theme: 'Graduation',
    template: 'Graduation',
    customColors: {
      primary: '#1e3a8a',
      secondary: '#eab308',
      bgStyle: 'gradient-academic',
      font: 'serif',
      buttonStyle: 'rounded-md'
    },
    story: [],
    timeline: [
      {
        id: 't1',
        date: '2022',
        title: 'First Semester',
        description: 'Late night study marathons and relentless focus.',
        image: ''
      },
      {
        id: 't2',
        date: '2026',
        title: 'Class of 2026',
        description: 'Graduated with Magna Cum Laude honors!',
        image: ''
      }
    ],
    secretMessage: {
      enabled: false
    },
    surpriseReveal: {
      enabled: true,
      boxText: 'An honor presentation dedicated to Maya 🎓',
      buttonText: 'Reveal Achievement 🌟',
      countdown: false
    },
    passwordProtected: false,
    countdown: {
      enabled: false
    },
    isPublic: true,
    views: 9
  }
];
