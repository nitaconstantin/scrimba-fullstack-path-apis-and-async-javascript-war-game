let deckId = 0;
const cardsContainer = document.getElementById('cards-container');
const gameStatus = document.querySelector('.game-status');
function handleClick() {
    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
        .then(res => res.json())
        .then(data => {
            deckId = data.deck_id;
            console.log(`Id: ${deckId}`)
        })
}

document.getElementById("new-deck").addEventListener("click", handleClick)
const  cardSpans = document.getElementsByClassName('card');
document.getElementById('draw-2-cards').addEventListener('click', function(){
    // console.log('What are you doing, dude?')
    let html = ''
    fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
        .then(res => res.json())
        .then(data => {
            if(!deckId){
                alert('First you need to press the new deck button')
            }else{
                const cards = data.cards;
                // console.log(cards);
                for(let i = 0; i < cardSpans.length; i++){
                    cardSpans[i].innerHTML = `
                        <img src="${cards[i].image}"/>
                    `
                }

                determineCardWinner(data.cards[0], data.cards[1]);
            }
            
        })

        
})

/**
 * Challenge:
 * 
 * Try to determine which of the 2 cards is the "winner" (has higher value)
 * Aces are the card with the highest "score"
 * 
 * Part 2:
 * Instead of logging the winner to the console, 
 * display an `h2` on the screen above the 2 cards 
 * that declares who the winner is.
 * 
 * If card1 is the higher card, display "Computer wins!"
 * If card2 is the higher card, display "You win!"
 * If they're equal, display "War!"
 */

function determineCardWinner(card1, card2){
    const valueOptions = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "JACK", "QUEEN", "KING", "ACE"];
    const card1IndexValue = valueOptions.indexOf(card1.value);
    const card2IndexValue = valueOptions.indexOf(card2.value);
    const cardWinner = card1IndexValue > card2IndexValue ? `Computer wins!` 
                                                        : card2IndexValue > card1IndexValue ? 'You win!'
                                                        : "War!";
    
    
    // console.log(cardWinner);  
    gameStatus.textContent = cardWinner;  

}





