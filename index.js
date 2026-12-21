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

document.getElementById('draw-2-cards').addEventListener('click', function(){
    // console.log('What are you doing, dude?')
    let html = ''
    fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
        .then(res => res.json())
        .then(data => {
            if(!deckId){
                alert('First you need to press the new deck button')
            }else{
                // console.log(data)
                const cards = data.cards;
                cards.forEach( card => {
                    html += `
                        <img src="${card.image}"/>
                    `
                })
            }
            cardsContainer.innerHTML = html
        })

        
})

/**
 * Challenge:
 * 
 * Display the images of the 2 cards you drew in the browser.
 * Probably best to use `innerHTML` to insert a couple <img> elements
 * on the page.
 */