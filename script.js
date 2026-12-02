const questions = [
  {
    prompt: '위도가 비슷한 두 도시 중 한 도시는 해발 100m, 다른 도시는 해발 1,500m에 있습니다. 높은 곳에 있는 도시의 평균 기온이 더 낮은 주된 까닭은 무엇일까요?',
    choices: ['해발 고도가 높을수록 기온이 낮아지기 때문에', '경도가 동쪽으로 이동할수록 기온이 낮아지기 때문에', '적도에서 멀어질수록 기온이 낮아지기 때문에', '바다와 가까울수록 기온이 낮아지기 때문에'],
    answer: 0,
    explanation: '위도가 비슷하다면 태양 에너지의 차이는 크지 않습니다. 일반적으로 해발 고도가 높아질수록 기온이 낮아집니다.'
  },
  {
    prompt: '축척이 1:250,000인 지도에서 두 지점 사이의 거리가 3.6cm입니다. 실제 거리는 얼마일까요?',
    choices: ['900m', '3.6km', '9km', '90km'],
    answer: 2,
    explanation: '지도 1cm는 실제 250,000cm, 즉 2.5km입니다. 2.5km × 3.6 = 실제 거리 9km입니다.'
  },
  {
    prompt: '한 지역에서 여름에는 바다에서 육지로 습한 바람이 불어 비가 많이 오고, 겨울에는 육지에서 바다로 건조한 바람이 붑니다. 이 강수 차이를 가장 잘 설명하는 요인은 무엇일까요?',
    choices: ['계절에 따라 바람 방향이 바뀌는 계절풍', '위도에 따라 태양 고도가 달라지는 현상', '산맥을 넘으며 공기가 따뜻해지는 현상', '해류가 해안의 기온을 조절하는 현상'],
    answer: 0,
    explanation: '계절풍은 계절에 따라 바람 방향이 바뀝니다. 여름 계절풍은 바다의 습기를 육지로 가져와 강수를 늘릴 수 있습니다.'
  },
  {
    prompt: '등고선 간격이 20m인 지도에서 A 지점은 해발 140m, B 지점은 해발 260m입니다. 두 지점의 높이 차이는 얼마일까요?',
    choices: ['80m', '100m', '120m', '140m'],
    answer: 2,
    explanation: '등고선 간격은 등고선 사이의 높이 차이를 나타냅니다. 두 지점의 차이는 260m − 140m = 120m입니다.'
  },
  {
    prompt: '한 나라의 인구 피라미드에서 아래쪽(어린 연령층)은 좁아지고 위쪽(고령층)은 넓어지고 있습니다. 이 나라에서 진행 중일 가능성이 가장 큰 변화는 무엇일까요?',
    choices: ['출생률 상승과 유소년층 증가', '고령화와 출생률 저하', '유소년층 증가와 평균 수명 감소', '인구의 농촌 집중'],
    answer: 1,
    explanation: '인구 피라미드의 아래쪽이 좁아지면 출생률 저하를, 위쪽이 넓어지면 고령 인구 증가를 생각할 수 있습니다.'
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
