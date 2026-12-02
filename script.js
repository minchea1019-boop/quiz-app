const questions = [
  {
    prompt: '지구를 북반구와 남반구로 나누는 기준이 되는 위선은 무엇일까요?',
    choices: ['적도', '본초 자오선', '북회귀선', '날짜 변경선'],
    answer: 0,
    explanation: '적도는 위도 0°인 가상의 선으로, 지구를 북반구와 남반구로 나눕니다.'
  },
  {
    prompt: '지도에서 축척이 1:100,000이라면, 지도 위 1cm는 실제 거리로 얼마일까요?',
    choices: ['100m', '1km', '10km', '100km'],
    answer: 1,
    explanation: '실제 100,000cm를 미터로 바꾸면 1,000m, 즉 1km입니다.'
  },
  {
    prompt: '오랜 기간에 걸쳐 한 지역에 반복해서 나타나는 대기의 평균적인 상태를 무엇이라고 할까요?',
    choices: ['날씨', '기후', '기압', '계절풍'],
    answer: 1,
    explanation: '기후는 오랜 기간 관찰한 날씨의 평균적인 특성입니다. 날씨는 짧은 시간 동안의 대기 상태를 말해요.'
  },
  {
    prompt: '지도에서 높이가 같은 지점을 연결해 지형의 높낮이를 나타내는 선은 무엇일까요?',
    choices: ['등온선', '등압선', '등고선', '경계선'],
    answer: 2,
    explanation: '등고선은 해발 고도가 같은 지점을 이은 선으로, 선 간격이 좁을수록 경사가 급합니다.'
  },
  {
    prompt: '강물이 바다와 만나는 하구에 흙과 모래가 쌓여 만들어진 지형은 무엇일까요?',
    choices: ['삼각주', '협곡', '사구', '분지'],
    answer: 0,
    explanation: '강이 운반한 퇴적물이 하구에 쌓이면 여러 갈래 물길과 함께 삼각주가 형성될 수 있습니다.'
  }
];

const quiz = document.querySelector('#quiz');
const result = document.querySelector('#result');
const questionCount = document.querySelector('#question-count');
const scoreCount = document.querySelector('#score-count strong');
const progressTrack = document.querySelector('.progress-track');
const progressFill = document.querySelector('#progress-fill');
const questionText = document.querySelector('#question-text');
const answerList = document.querySelector('#answer-list');
const feedback = document.querySelector('#feedback');
const feedbackIcon = document.querySelector('#feedback-icon');
const feedbackTitle = document.querySelector('#feedback-title');
const feedbackExplanation = document.querySelector('#feedback-explanation');
const nextButton = document.querySelector('#next-button');
const resultTitle = document.querySelector('#result-title');
const resultScore = document.querySelector('#result-score');
const resultCopy = document.querySelector('#result-copy');
const restartButton = document.querySelector('#restart-button');

let currentIndex = 0;
let score = 0;

function renderQuestion() {
  const question = questions[currentIndex];
  questionCount.innerHTML = `문제 ${currentIndex + 1} <span>/ ${questions.length}</span>`;
  scoreCount.textContent = score;
  progressTrack.setAttribute('aria-valuenow', String(currentIndex + 1));
  progressFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  questionText.textContent = question.prompt;
  answerList.replaceChildren();
  feedback.hidden = true;
  feedback.classList.remove('is-wrong');
  nextButton.hidden = true;

  question.choices.forEach((choice, index) => {
    const button = document.createElement('button');
    button.className = 'answer-option';
    button.type = 'button';
    button.dataset.index = String(index);
    button.innerHTML = `<span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span><span class="option-text"></span>`;
    button.querySelector('.option-text').textContent = choice;
    button.addEventListener('click', () => chooseAnswer(index));
    answerList.append(button);
  });
}

function chooseAnswer(selectedIndex) {
  const question = questions[currentIndex];
  const buttons = [...answerList.querySelectorAll('.answer-option')];
  if (buttons.some((button) => button.disabled)) return;

  buttons.forEach((button) => { button.disabled = true; });
  const correct = selectedIndex === question.answer;
  if (correct) score += 1;
  scoreCount.textContent = score;

  buttons[question.answer].classList.add('is-answer');
  buttons[question.answer].classList.add('is-correct');
  if (!correct) buttons[selectedIndex].classList.add('is-wrong');

  feedback.hidden = false;
  feedback.classList.toggle('is-wrong', !correct);
  feedbackIcon.textContent = correct ? '✓' : '!';
  feedbackTitle.textContent = correct ? '정답이에요!' : '아쉬워요. 정답을 확인해 보세요.';
  feedbackExplanation.textContent = question.explanation;
  nextButton.innerHTML = `${currentIndex === questions.length - 1 ? '결과 보기' : '다음 문제'} <span aria-hidden="true">→</span>`;
  nextButton.hidden = false;
  nextButton.focus();
}

function showResult() {
  quiz.hidden = true;
  result.hidden = false;
  resultTitle.textContent = score === questions.length ? '완벽해요!' : score >= 3 ? '멋지게 마쳤어요' : '좋은 연습이었어요';
  resultScore.textContent = `${questions.length}문제 중 ${score}문제 정답`;
  resultCopy.textContent = score === questions.length ? '지리 감각이 아주 훌륭해요.' : '다시 풀면서 지리 상식을 한 번 더 익혀 보세요.';
  restartButton.focus();
}

nextButton.addEventListener('click', () => {
  if (currentIndex === questions.length - 1) {
    showResult();
    return;
  }
  currentIndex += 1;
  renderQuestion();
  questionText.focus?.();
});

restartButton.addEventListener('click', () => {
  currentIndex = 0;
  score = 0;
  result.hidden = true;
  quiz.hidden = false;
  renderQuestion();
  answerList.querySelector('button')?.focus();
});

renderQuestion();
