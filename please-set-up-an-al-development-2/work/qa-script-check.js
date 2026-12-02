
    const flashcards = [
      {
        question: "What does HTML stand for?",
        answer: "HyperText Markup Language"
      },
      {
        question: "What does CSS control on a web page?",
        answer: "The presentation and visual styling of the page"
      },
      {
        question: "Which language adds behavior to a web page?",
        answer: "JavaScript"
      }
    ];

    let currentIndex = 0;
    let showingAnswer = false;

    const card = document.querySelector("#flashcard");
    const sideLabel = document.querySelector("#side-label");
    const cardText = document.querySelector("#card-text");
    const progress = document.querySelector("#progress");
    const nextButton = document.querySelector("#next-button");

    function renderCard() {
      const currentCard = flashcards[currentIndex];
      const side = showingAnswer ? "answer" : "question";
      sideLabel.textContent = showingAnswer ? "Answer" : "Question";
      cardText.textContent = showingAnswer ? currentCard.answer : currentCard.question;
      card.dataset.side = side;
      card.setAttribute("aria-label", `${sideLabel.textContent}: ${cardText.textContent}. Activate to show the ${showingAnswer ? "question" : "answer"}.`);
      progress.textContent = `Card ${currentIndex + 1} of ${flashcards.length}`;
      nextButton.textContent = currentIndex === flashcards.length - 1 ? "Restart" : "Next";
    }

    card.addEventListener("click", () => {
      showingAnswer = !showingAnswer;
      renderCard();
    });

    nextButton.addEventListener("click", () => {
      currentIndex = currentIndex === flashcards.length - 1 ? 0 : currentIndex + 1;
      showingAnswer = false;
      renderCard();
      card.focus();
    });

    renderCard();
  
