let deckId = 0;
const cardsContainer = document.getElementById('cards-container');
const gameStatus = document.querySelector('.game-status');
const remaining = document.getElementById('remaining');
let computerScore= 0;
let userScore = 0;
const userText = document.getElementById('user-text');
const computerText = document.getElementById('computer-text');

const  cardSpans = document.getElementsByClassName('card');
let gameIsFinished = false;

function handleClick() {
    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
        .then(res => res.json())
        .then(data => {
            deckId = data.deck_id;
            console.log(`Id: ${deckId}`)
            remaining.textContent  = `Remaining cards: ${data.remaining}`
            userText.textContent = `User score: ${userScore}`
            computerText.textContent = `Computer score: ${computerScore}`

            if(gameIsFinished){
                computerScore = 0;
                userScore = 0
                computerText.textContent = `Computer score: ${computerScore}`
                userText.textContent = `User score: ${userScore}`
                document.getElementById('draw-2-cards').disabled = false;
                gameStatus.textContent = 'Game of war';
                for(let card of cardSpans){
                    card.innerHTML = ''
                }
            }
        })
}

document.getElementById("new-deck").addEventListener("click", handleClick)

document.getElementById('draw-2-cards').addEventListener('click', function(){
    let html = ''
    fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
        .then(res => res.json())
        .then(data => {
            if(!deckId){
                alert('First you need to press the new deck button')
            }else{
                const cards = data.cards;
                
                remaining.textContent = `Remaining cards: ${data.remaining}`
                for(let i = 0; i < cardSpans.length; i++){
                    cardSpans[i].innerHTML = `
                        <img src="${cards[i].image}"/>
                    `
                }
                determineCardWinner(data.cards[0], data.cards[1]);

                if(data.remaining === 0){
                    document.getElementById('draw-2-cards').disabled = true;
                    
                    const winner = computerScore > userScore ? 'computer wins the game'
                                : computerScore < userScore ? 'user wins the game'
                                : "It's a tie"  
                    
                    gameStatus.textContent = winner;
                    gameIsFinished = true;                                        
                }

               

                
            }
            
        })

        
})

function determineCardWinner(card1, card2){
    const valueOptions = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "JACK", "QUEEN", "KING", "ACE"];
    const card1IndexValue = valueOptions.indexOf(card1.value);
    const card2IndexValue = valueOptions.indexOf(card2.value);
    const cardWinner = card1IndexValue > card2IndexValue ? `Computer wins!` 
                                                        : card2IndexValue > card1IndexValue ? 'You win!'
                                                        : "War!";
    
    if(card1IndexValue > card2IndexValue){
        computerScore++
        computerText.textContent = `Computer score: ${computerScore}`
    }else if(card1IndexValue < card2IndexValue){
        userScore++
        userText.textContent = `User score: ${userScore}`
    }

    
    // console.log(cardWinner);  
    

}





