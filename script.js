var colors = [
  '#16a085', '#27ae60', '#2c3e50', '#f39c12', '#e74c3c', '#9b59b6',
  '#FB6964', '#342224', '#472E32', '#6d6805ff', '#77B1A9', '#73A857',

  '#1abc9c', '#2ecc71', '#3498db', '#9b59b6', '#34495e', '#f1c40f',
  '#e67e22', '#e74c3c', '#00a9d3ff', '#95a5a6', '#7f8c8d', '#d35400',

  '#c0392b', '#2980b9', '#8e44ad', '#2c3e50', '#16a085', '#27ae60',
  '#f39c12', '#d35400', '#1abc9c', '#2ecc71', '#3498db', '#9b59b6',

  '#f1c40f', '#e67e22', '#e74c3c', '#95a5a6', '#7f8c8d', '#34495e',
  '#c0392b', '#8e44ad', '#2980b9', '#27ae60', '#16a085', '#73A857',

  '#00cec9', '#6c5ce7', '#fd79a8', '#e17055', '#fab1a0', '#00b894',
  '#002636ff', '#636e72', '#2d3436', '#554100ff', '#0c7e5eff', '#196d6dff',

  '#74b9ff', '#a29bfe', '#fd79a8', '#e84393', '#e17055', '#ffd500ff',
  '#badc58', '#6ab04c', '#4834d4', '#be2edd', '#22a6b3', '#130f40',

  '#30336b', '#535c68', '#ff7675', '#d63031', '#e84393', '#fd79a8',
  '#0984e3', '#00cec9', '#00b894', '#fab1a0', '#ffca1bff', '#63045bff',

  '#005507ff', '#7a0c68ff', '#2a2847ff', '#0a1b22ff', '#1d3b47ff', '#636e72',
  '#2d3436', '#1e272e', '#485460', '#05721dff', '#ff5252', '#ff793f',

  '#ffb142', '#aa7a00ff'
];

var textShadows = colors.map(c => `10px 10px 100px 20px ${c}`);
class Qoutes {
    constructor() {
        this.qoute = [
  {
    id: 1,
    qoute: "I think, therefore I am.",
    author: "René Descartes",
  },
  {
    id: 2,
    qoute: "To be, or not to be: that is the question.",
    author: "William Shakespeare",
  },
  {
    id: 3,
    qoute: "The only thing we have to fear is fear itself.",
    author: "Franklin D. Roosevelt",
  },
  {
    id: 4,
    qoute: "I have a dream.",
    author: "Martin Luther King Jr.",
  },
  {
    id: 5,
    qoute: "That which does not kill us makes us stronger.",
    author: "Friedrich Nietzsche",
  },
  {
    id: 6,
    qoute: "In the beginning, God created the heavens and the earth.",
    author: "Genesis 1:1 (Bible)",
  },
  {
    id: 7,
    qoute: "All men are created equal.",
    author: "Thomas Jefferson",
  },
  {
    id: 8,
    qoute: "Give me liberty, or give me death!",
    author: "Patrick Henry",
  },
  {
    id: 9,
    qoute: "Knowledge is power.",
    author: "Francis Bacon",
  },
  {
    id: 10,
    qoute: "The pen is mightier than the sword.",
    author: "Edward Bulwer-Lytton",
  },
  {
    id: 11,
    qoute: "Imagination is more important than knowledge.",
    author: "Albert Einstein",
  },
  {
    id: 12,
    qoute: "Ask not what your country can do for you—ask what you can do for your country.",
    author: "John F. Kennedy",
  },
  {
    id: 13,
    qoute: "A journey of a thousand kilometers begins with one step forward.",
    author: "Gad NIYOGISUBIZO",
  },
  {
    id: 14,
    qoute: "Do unto others as you would have them do unto you.",
    author: "Jesus Christ",
  },
  {
    id: 15,
    qoute: "The unexamined life is not worth living.",
    author: "Socrates",
  },
  {
    id: 16,
    qoute: "Happiness depends upon ourselves.",
    author: "Aristotle",
  },
  {
    id: 17,
    qoute: "Injustice anywhere is a threat to justice everywhere.",
    author: "Martin Luther King Jr.",
  },
  {
    id: 18,
    qoute: "Stay hungry, stay foolish.",
    author: "Steve Jobs",
  },
  {
    id: 19,
    qoute: "The best way to predict the future is to create it.",
    author: "Peter Drucker",
  },
  {
    id: 20,
    qoute: "Time is money.",
    author: "Benjamin Franklin",
  },
  {
    id: 21,
    qoute: "Fortune favors the bold.",
    author: "Virgil",
  },
  {
    id: 22,
    qoute: "The truth will set you free, but first it will make you miserable.",
    author: "James A. Garfield",
  },
  {
    id: 23,
    qoute: "Not everything that can be counted counts, and not everything that counts can be counted.",
    author: "Albert Einstein",
  },
  {
    id: 24,
    qoute: "The way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
  },
  {
    id: 25,
    qoute: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    id: 26,
    qoute: "You miss 100% of the shots you don’t take.",
    author: "Wayne Gretzky",
  },
  {
    id: 27,
    qoute: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde",
  },
  {
    id: 28,
    qoute: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
    author: "Albert Einstein",
  },
  {
    id: 29,
    qoute: "So it goes.",
    author: "Kurt Vonnegut",
  },
  {
    id: 30,
    qoute: "The greatest wealth is to live content with little.",
    author: "Plato",
  },
  {
    id: 31,
    qoute: "Do not go where the path may lead, go instead where there is no path and leave a trail.",
    author: "Ralph Waldo Emerson",
  },
  {
    id: 32,
    qoute: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
  },
  {
    id: 33,
    qoute: "Float like a butterfly, sting like a bee.",
    author: "Muhammad Ali",
  },
  {
    id: 34,
    qoute: "Don’t count the days, make the days count.",
    author: "Muhammad Ali",
  },
  {
    id: 35,
    qoute: "It always seems impossible until it’s done.",
    author: "Nelson Mandela",
  },
  {
    id: 36,
    qoute: "Education is the most powerful weapon which you can use to change the world.",
    author: "Nelson Mandela",
  },
  {
    id: 37,
    qoute: "The man who moves a mountain begins by carrying away small stones.",
    author: "Confucius",
  },
  {
    id: 38,
    qoute: "When we are no longer able to change a situation, we are challenged to change ourselves.",
    author: "Viktor Frankl",
  },
  {
    id: 39,
    qoute: "Hell is other people.",
    author: "Jean-Paul Sartre",
  },
  {
    id: 40,
    qoute: "Power tends to corrupt, and absolute power corrupts absolutely.",
    author: "Lord Acton",
  },
  {
    id: 41,
    qoute: "An eye for an eye will leave the whole world blind.",
    author: "Mahatma Gandhi",
  },
  {
    id: 42,
    qoute: "Be the change that you wish to see in the world.",
    author: "Mahatma Gandhi",
  },
  {
    id: 43,
    qoute: "The weak can never forgive. Forgiveness is the attribute of the strong.",
    author: "Mahatma Gandhi",
  },
  {
    id: 44,
    qoute: "Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.",
    author: "Buddha",
  },
  {
    id: 45,
    qoute: "Peace comes from within. Do not seek it without.",
    author: "Buddha",
  },
  {
    id: 46,
    qoute: "Health is the greatest gift, contentment the greatest wealth, faithfulness the best relationship.",
    author: "Buddha",
  },
  {
    id: 47,
    qoute: "Knowing yourself is the beginning of all wisdom.",
    author: "Aristotle",
  },
  {
    id: 48,
    qoute: "No man has a good enough memory to be a successful liar.",
    author: "Abraham Lincoln",
  },
  {
    id: 49,
    qoute: "Whatever you are, be a good one.",
    author: "Abraham Lincoln",
  },
  {
    id: 50,
    qoute: "Folks are usually about as happy as they make their minds up to be.",
    author: "Abraham Lincoln",
  },
  {
    id: 51,
    qoute: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  {
    id: 52,
    qoute: "Great minds discuss ideas; average minds discuss events; small minds discuss people.",
    author: "Eleanor Roosevelt",
  },
  {
    id: 53,
    qoute: "Do one thing every day that scares you.",
    author: "Eleanor Roosevelt",
  },
  {
    id: 54,
    qoute: "Turn your wounds into wisdom.",
    author: "Oprah Winfrey",
  },
  {
    id: 55,
    qoute: "You become what you believe.",
    author: "Oprah Winfrey",
  },
  {
    id: 56,
    qoute: "Failure is another stepping stone to greatness.",
    author: "Oprah Winfrey",
  },
  {
    id: 57,
    qoute: "Strive not to be a success, but rather to be of value.",
    author: "Albert Einstein",
  },
  {
    id: 58,
    qoute: "Try not to become a man of success but rather try to become a man of value.",
    author: "Albert Einstein",
  },
  {
    id: 59,
    qoute: "The only true wisdom is in knowing you know nothing.",
    author: "Socrates",
  },
  {
    id: 60,
    qoute: "He who opens a school door, closes a prison.",
    author: "Victor Hugo",
  },
  {
    id: 61,
    qoute: "Even the darkest night will end and the sun will rise.",
    author: "Victor Hugo",
  },
  {
    id: 62,
    qoute: "Laughter is the sun that drives winter from the human face.",
    author: "Victor Hugo",
  },
  {
    id: 63,
    qoute: "Courage is grace under pressure.",
    author: "Ernest Hemingway",
  },
  {
    id: 64,
    qoute: "The world breaks everyone, and afterward, many are strong at the broken places.",
    author: "Ernest Hemingway",
  },
  {
    id: 65,
    qoute: "Happiness in intelligent people is the rarest thing I know.",
    author: "Ernest Hemingway",
  },
  {
    id: 66,
    qoute: "The purpose of our lives is to be happy.",
    author: "Dalai Lama",
  },
  {
    id: 67,
    qoute: "My religion is very simple. My religion is kindness.",
    author: "Dalai Lama",
  },
  {
    id: 68,
    qoute: "Love and compassion are necessities, not luxuries. Without them humanity cannot survive.",
    author: "Dalai Lama",
  },
  {
    id: 69,
    qoute: "History is written by the victors.",
    author: "Winston Churchill",
  },
  {
    id: 70,
    qoute: "Attitude is a little thing that makes a big difference.",
    author: "Winston Churchill",
  },
  {
    id: 71,
    qoute: "Success consists of going from failure to failure without loss of enthusiasm.",
    author: "Winston Churchill",
  },
  {
    id: 72,
    qoute: "To improve is to change; to be perfect is to change often.",
    author: "Winston Churchill",
  },
  {
    id: 73,
    qoute: "A room without books is like a body without a soul.",
    author: "Cicero",
  },
  {
    id: 74,
    qoute: "Gratitude is not only the greatest of virtues, but the parent of all others.",
    author: "Cicero",
  },
  {
    id: 75,
    qoute: "If you have a garden and a library, you have everything you need.",
    author: "Cicero",
  },
  {
    id: 76,
    qoute: "Without music, life would be a mistake.",
    author: "Friedrich Nietzsche",
  },
  {
    id: 77,
    qoute: "He who has a why to live can bear almost any how.",
    author: "Friedrich Nietzsche",
  },
  {
    id: 78,
    qoute: "There are no facts, only interpretations.",
    author: "Friedrich Nietzsche",
  },
  {
    id: 79,
    qoute: "We accept the love we think we deserve.",
    author: "Stephen Chbosky",
  },
  {
    id: 80,
    qoute: "So many books, so little time.",
    author: "Frank Zappa",
  },
  {
    id: 81,
    qoute: "A reader lives a thousand lives before he dies. The man who never reads lives only one.",
    author: "George R.R. Martin",
  },
  {
    id: 82,
    qoute: "The mind is everything. What you think you become.",
    author: "Buddha",
  },
  {
    id: 83,
    qoute: "Do not pray for an easy life, pray for the strength to endure a difficult one.",
    author: "Bruce Lee",
  },
  {
    id: 84,
    qoute: "Adapt what is useful, reject what is useless, and add what is specifically your own.",
    author: "Bruce Lee",
  },
  {
    id: 85,
    qoute: "If you love life, don’t waste time, for time is what life is made up of.",
    author: "Bruce Lee",
  },
  {
    id: 86,
    qoute: "Opportunities don't happen, you create them.",
    author: "Chris Grosser",
  },
  {
    id: 87,
    qoute: "Dream big and dare to fail.",
    author: "Norman Vaughan",
  },
  {
    id: 88,
    qoute: "Do not wait to strike till the iron is hot; but make it hot by striking.",
    author: "William Butler Yeats",
  },
  {
    id: 89,
    qoute: "Life isn’t about getting and having, it’s about giving and being.",
    author: "Kevin Kruse",
  },
  {
    id: 90,
    qoute: "Your time is limited, so don’t waste it living someone else’s life.",
    author: "Steve Jobs",
  },
  {
    id: 91,
    qoute: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs",
  },
  {
    id: 92,
    qoute: "Stay hungry, stay foolish.",
    author: "Steve Jobs",
  },
  {
    id: 93,
    qoute: "The only limit to our realization of tomorrow will be our doubts of today.",
    author: "Franklin D. Roosevelt",
  },
  {
    id: 94,
    qoute: "When you reach the end of your rope, tie a knot in it and hang on.",
    author: "Franklin D. Roosevelt",
  },
  {
    id: 95,
    qoute: "Happiness is not something ready made. It comes from your own actions.",
    author: "Dalai Lama",
  },
  {
    id: 96,
    qoute: "A person who never made a mistake never tried anything new.",
    author: "Albert Einstein",
  },
  {
    id: 97,
    qoute: "Logic will get you from A to B. Imagination will take you everywhere.",
    author: "Albert Einstein",
  },
  {
    id: 98,
    qoute: "The important thing is not to stop questioning. Curiosity has its own reason for existing.",
    author: "Albert Einstein",
  },
  {
    id: 99,
    qoute: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
  },
  {
    id: 100,
    qoute: "Our greatest glory is not in never falling, but in rising every time we fall.",
    author: "Confucius",
  }
];

    };

};




const nextCoutes = () => {

    const body = document.querySelector("body");
 

   
    const qoutes = new Qoutes();
       
        const qouteContainer = document.querySelector(".qoute-container");
        let randomIndex = Math.floor(Math.random() * qoutes.qoute.length);
        console.log("This qoute has id of "+randomIndex);
        let randomColor = Math.floor(Math.random() * colors.length);
        body.style.backgroundColor = colors[randomColor];
        qouteContainer.style.color = colors[randomColor];
        let a=qouteContainer.style.boxShadow = "inset "+textShadows[randomColor];
        console.log(a)
        qouteContainer.innerHTML = `
    <h3>${qoutes.qoute[randomIndex].author}</h3>
    <p><sup><i class="fa-solid fa-quote-left"></i></sup>${qoutes.qoute[randomIndex].qoute}</p>
     <div class="icon-btn">
            <button type="button" id="x" onclick="twitter()"><i class="fa-brands fa-x-twitter fa-bounce" style="color:${colors[randomColor]};"></i></button>
            <button type="button" id="ig" onclick="instagram()"><i class="fa-brands fa-instagram fa-bounce" style="color:${colors[randomColor]};"></i></button>
            <button type="button" id="arrow" onclick="nextCoutes()">
                <i class="fa-solid fa-arrow-right"></i>
            </button>`;
      
    
};
const instagram = ()=>{
    const IG = document.querySelector("#ig");
    const url = 'https://www.instagram.com/be.humble.no1/';
    IG.addEventListener("click",()=>{
        window.open(url);
    })
}
const twitter = ()=>{
    const twitter = document.querySelector("#x");
    const url = 'https://x.com/Gad_off2';
    twitter.addEventListener("click",()=>{
        window.open(url);
    })
}