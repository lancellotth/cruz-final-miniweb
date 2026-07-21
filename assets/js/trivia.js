(function () {
  'use strict';

  const game = document.querySelector('[data-trivia-game]');
  if (!game) return;

  const questions = [
    {
      question: 'Which book records the outpouring of the Holy Spirit on the Day of Pentecost?',
      options: ['Genesis', 'Psalms', 'Acts', 'Revelation'],
      answer: 2,
      note: 'Acts 2 records the Day of Pentecost.'
    },
    {
      question: 'According to Deuteronomy 6:4, how is the Lord described?',
      options: ['One Lord', 'Three separate gods', 'An unknown spirit', 'An angel'],
      answer: 0,
      note: 'Deuteronomy 6:4 is a key biblical statement about the oneness of God.'
    },
    {
      question: 'What three events summarize the gospel in 1 Corinthians 15:1-4?',
      options: [
        'Creation, flood, and exodus',
        'Death, burial, and resurrection of Jesus',
        'Prayer, fasting, and giving',
        'Birth, childhood, and ministry of Jesus'
      ],
      answer: 1,
      note: 'The gospel centers on the death, burial, and resurrection of Jesus Christ.'
    },
    {
      question: 'In Acts 2:38, what did Peter tell the people to do first?',
      options: ['Repent', 'Build a church', 'Travel to Jerusalem', 'Write a letter'],
      answer: 0,
      note: 'Peter began with the call to repentance.'
    },
    {
      question: 'Which command copies a remote Git repository to your computer?',
      options: ['git push', 'git clone', 'git merge', 'git status'],
      answer: 1,
      note: 'This question connects the website to the Version Control lesson used in the project.'
    }
  ];

  const questionText = game.querySelector('[data-question]');
  const answers = game.querySelector('[data-answers]');
  const progress = game.querySelector('[data-progress]');
  const scoreText = game.querySelector('[data-score]');
  const feedback = game.querySelector('[data-feedback]');
  const nextButton = game.querySelector('[data-next-question]');
  const restartButton = game.querySelector('[data-restart]');

  let currentIndex = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    const current = questions[currentIndex];
    answered = false;
    questionText.textContent = current.question;
    progress.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
    scoreText.textContent = `Score: ${score}`;
    feedback.textContent = '';
    nextButton.hidden = true;
    restartButton.hidden = true;
    answers.innerHTML = '';

    current.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer-button';
      button.setAttribute('aria-pressed', 'false');
      button.textContent = option;
      button.addEventListener('click', () => chooseAnswer(index, button));
      answers.appendChild(button);
    });
  }

  function chooseAnswer(selectedIndex, selectedButton) {
    if (answered) return;
    answered = true;
    selectedButton.setAttribute('aria-pressed', 'true');

    const current = questions[currentIndex];
    const buttons = [...answers.querySelectorAll('button')];

    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === current.answer) button.classList.add('correct');
    });

    if (selectedIndex === current.answer) {
      score += 1;
      feedback.textContent = `Correct. ${current.note}`;
    } else {
      selectedButton.classList.add('incorrect');
      feedback.textContent = `Not quite. ${current.note}`;
    }

    scoreText.textContent = `Score: ${score}`;

    if (currentIndex < questions.length - 1) {
      nextButton.hidden = false;
    } else {
      feedback.textContent += ` Final score: ${score} out of ${questions.length}.`;
      restartButton.hidden = false;
    }
  }

  nextButton.addEventListener('click', () => {
    currentIndex += 1;
    renderQuestion();
  });

  restartButton.addEventListener('click', () => {
    currentIndex = 0;
    score = 0;
    renderQuestion();
  });

  renderQuestion();
})();
