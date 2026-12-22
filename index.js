let deckId = 0;
const cardsContainer = document.getElementById('cards-container');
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
            }
            
        })

        
})

/**
 * Challenge:
 * 
 * Try to determine which of the 2 cards is the "winner" (has higher value)
 * Aces are the card with the highest "score"
 * 
 * In parts:
 * 
 * 1. Create a function that takes 2 card objects as parameters, 
 * `card1` and `card2`. These card objects have a property called
 * `value`, which can be any one of the following strings, in
 * order of rising "score":
 * 
 * "2", "3", "4", "5", "6", "7", "8", "9", 
 * "10", "JACK", "QUEEN", "KING", "ACE"
 * 
 * I.e. "2" is the lowest score and "ACE" is the highest.
 * 
 * The function should determine which of the 2 cards (`card1`
 * or `card2`) has the higher score, or if they have the same score.
 * 
 * Log which card wins (or "It's a tie!" 
 * if they're the same) to the console
 */

function determineCardWinner(card1, card2){
    const valueOptions = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "JACK", "QUEEN", "KING", "ACE"];
    const card1IndexValue = valueOptions.indexOf(card1.value);
    const card2IndexValue = valueOptions.indexOf(card2.value);
    const cardWinner = card1IndexValue > card2IndexValue ? `Card 1 is the winner` 
                                                        : card2IndexValue > card1IndexValue ? 'Card 2 is the winner'
                                                        : "It's a tie!";
    
    
    console.log('Card 1: ', card1IndexValue);
    console.log('Card 2: ', card2IndexValue);
    console.log(cardWinner);    

}

const card1Obj = {
    value: '7'
}

const card2Obj = {
    value: '5',
}

determineCardWinner(card1Obj, card2Obj)




