let deckId = 0;
const cardsContainer = document.getElementById('cards-container');
const gameStatus = document.querySelector('.game-status');
const remaining = document.getElementById('remaining');
function handleClick() {
    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
        .then(res => res.json())
        .then(data => {
            deckId = data.deck_id;
            console.log(`Id: ${deckId}`)
            remaining.textContent  = `Remaining cards: ${data.remaining}`
        })
}

document.getElementById("new-deck").addEventListener("click", handleClick)
/**
 * Challenge:
 * 
 * Display the number of remaining cards when we request a new deck, 
 * not just when we draw the 2 cards.
 * 
 * Hint: check the data coming back from when we get a new deck.
 */
const  cardSpans = document.getElementsByClassName('card');
document.getElementById('draw-2-cards').addEventListener('click', function(){
    let html = ''
    fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
        .then(res => res.json())
        .then(data => {
            if(!deckId){
                alert('First you need to press the new deck button')
            }else{
                const cards = data.cards;
                console.log(cards);
                remaining.textContent = `Remaining cards: ${data.remaining}`
                for(let i = 0; i < cardSpans.length; i++){
                    cardSpans[i].innerHTML = `
                        <img src="${cards[i].image}"/>
                    `
                }

                if(data.remaining === 0){
                    document.getElementById('draw-2-cards').disabled = true;
                }

               

                determineCardWinner(data.cards[0], data.cards[1]);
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
    
    
    // console.log(cardWinner);  
    gameStatus.textContent = cardWinner;  

}





