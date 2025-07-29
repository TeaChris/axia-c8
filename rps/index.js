const endGameButton = document.getElementById('endGameButton')
const descriptionDiv = document.getElementById('description')
const rpsButtons = document.querySelectorAll('.rpsButton')
const resultDiv = document.getElementById('result')
const scoreDiv = document.getElementById('score')

// states
let playerScore = 0
let computerScore = 0

// available choices
const choices = ['Rock', 'Paper', 'Scissors']

const getComputerChoice = () => {
  const randomIndex = Math.floor(Math.random() * choices.length)
  return choices[randomIndex]
}

const getResult = (playerChoice, computerChoice) => {
  if (playerChoice === computerChoice) return 'draw'

  const wins = {
    Rock: 'Scissors',
    Paper: 'Rock',
    Scissors: 'Paper',
  }

  return wins[playerChoice] === computerChoice ? 'win' : 'lose'
}

const showResult = (playerChoice, computerChoice, result) => {
  if (result === 'win') {
    playerScore++
    resultDiv.textContent = 'You Win!🎉'
  } else if (result === 'lose') {
    computerScore++
    resultDiv.textContent = 'You Lose!😤'
  } else {
    resultDiv.textContent = `It's a Draw!🙄`
  }

  descriptionDiv.textContent = `You chose ${playerChoice}, Computer chose ${computerChoice}`
  scoreDiv.textContent = `Player: ${playerScore} | Computer: ${computerScore}`
}

const handleRPSClick = (event) => {
  const playerChoice = event.target.value
  const computerChoice = getComputerChoice()
  const result = getResult(playerChoice, computerChoice)
  showResult(playerChoice, computerChoice, result)
}

const clearGame = () => {
  playerScore = 0
  computerScore = 0
  scoreDiv.textContent = ''
  resultDiv.textContent = ''
  descriptionDiv.textContent = ''
}

rpsButtons.forEach((button) => button.addEventListener('click', handleRPSClick))
endGameButton.addEventListener('click', clearGame)
