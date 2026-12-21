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
                // console.log(cards)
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
 * Place each of the cards we draw into its respective card-slot
 * Hint: consider using element.children in the DOM instead of
 * giving each card-slot its own unique ID
 * 
 * https://developer.mozilla.org/en-US/docs/Web/API/Element/children
 */