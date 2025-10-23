import React, { useState, useEffect, useCallback } from 'react';
import { createRoot } from 'react-dom/client';

// NOTE: These are placeholders for the base64 encoded image data from the user's files.
const CARD_BACK_IMAGE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='; // Placeholder for Treasure chest art
const GEM_IMAGE = 'data:image/png;base64,GEM';
const GOLD_ROLL_IMAGE = 'data:image/png;base64,GOLD_ROLL';
const GOLD_10_IMAGE = 'data:image/png;base64,GOLD_10';
const GOLD_20_IMAGE = 'data:image/png;base64,GOLD_20';
const GOLD_25_IMAGE = 'data:image/png;base64,GOLD_25';
const GOLD_50_IMAGE = 'data:image/png;base64,GOLD_50';
const HEROIC_BREW_IMAGE = 'data:image/png;base64,HEROIC_BREW';
const HOLY_WATER_IMAGE = 'data:image/png;base64,HOLY_WATER';
const JEWELS_IMAGE = 'data:image/png;base64,JEWELS';
const NOTHING_IMAGE = 'data:image/png;base64,NOTHING';
const POTION_HEALING_IMAGE = 'data:image/png;base64,POTION_HEALING';
const POTION_RESILIENCE_IMAGE = 'data:image/png;base64,POTION_RESILIENCE';
const POTION_SPEED_IMAGE = 'data:image/png;base64,POTION_SPEED';
const POTION_STRENGTH_IMAGE = 'data:image/png;base64,POTION_STRENGTH';
const TRAP_ARROW_IMAGE = 'data:image/png;base64,TRAP_ARROW';
const TRAP_PIT_IMAGE = 'data:image/png;base64,TRAP_PIT';
const TREASURE_HORDE_IMAGE = 'data:image/png;base64,TREASURE_HORDE';
const WANDERING_MONSTER_IMAGE = 'data:image/png;base64,WANDERING_MONSTER';


interface Card {
  name: string;
  description: string;
  type: 'treasure' | 'trap' | 'monster' | 'neutral';
  image: string;
}

const FULL_DECK: Card[] = [
    { name: 'Gem!', description: 'Tucked into the toe of an old boot you find a valuable Gem. The stone is worth 50 gold coins. Record the money on the back of your character sheet.', type: 'treasure', image: GEM_IMAGE },
    { name: 'Gold!', description: 'You search and find small amounts of gold hidden in several places. But you lose track of time. Roll one die and multiply the result by ten to see how many gold coins you find. Miss your next go. Record the money on the back of your character sheet.', type: 'treasure', image: GOLD_ROLL_IMAGE },
    { name: 'Gold!', description: 'A meagre haul of just 10 gold coins is found in the pocket of a smelly, worn jerkin. Record the money on the back of your character sheet.', type: 'treasure', image: GOLD_10_IMAGE },
    { name: 'Gold!', description: 'A rummage through several items of clothing reveals 20 gold coins. Record the money on the back of your character sheet.', type: 'treasure', image: GOLD_20_IMAGE },
    { name: 'Gold!', description: 'Amidst the clutter, the old rags, the greasy fur robes and soiled blankets, you find 25 gold coins. Record the money on the back of your character sheet.', type: 'treasure', image: GOLD_25_IMAGE },
    { name: 'Gold!', description: 'Foolishly left unhidden lies a small box containing 25 gold coins. Record the money on the back of your character sheet.', type: 'treasure', image: GOLD_25_IMAGE },
    { name: 'Gold!', description: 'You find a loose stone behind which is hidden a small leather pouch wrapped in an old rag. You look inside the pouch and find 50 gold coins. Record the money on the back of your character sheet.', type: 'treasure', image: GOLD_50_IMAGE },
    { name: 'Heroic Brew', description: 'A leather bag hanging on the wall contains a potion. It is a Heroic Brew. The potion may be taken just before you are about to attack. Any player who drinks the potion will be able to make two attacks instead of one, for one turn only. The card is then discarded.', type: 'treasure', image: HEROIC_BREW_IMAGE },
    { name: 'Holy Water', description: 'Discarded and forgotten in a corner of the room you find a vial of Holy Water. You may use the Holy Water instead of attacking. It will kill any undead creature: Skeleton, Zombie, Mummy. Discard after use.', type: 'treasure', image: HOLY_WATER_IMAGE },
    { name: 'Jewels!', description: 'You find a small wooden box. The box is plain and old but within... it is lined with velvet and contains 50 gold coins\' worth of jewels. Record the money on the back of your character sheet.', type: 'treasure', image: JEWELS_IMAGE },
    { name: 'Nothing', description: 'Despite a thorough search you find nothing.', type: 'neutral', image: NOTHING_IMAGE },
    { name: 'Potion of Healing', description: 'Enveloped in a bundle of rags you find a small bottle of liquid. You recognise it as a healing potion. You may drink the potion at any time. It will restore up to four lost Body points. The card is then discarded.', type: 'treasure', image: POTION_HEALING_IMAGE },
    { name: 'Potion of Healing', description: 'Enveloped in a bundle of rags you find a small bottle of liquid. You recognise it as a healing potion. You may drink the potion at any time. It will restore up to four lost Body points. The card is then discarded.', type: 'treasure', image: POTION_HEALING_IMAGE },
    { name: 'Potion of Resilience', description: 'Amidst a collection of old bottles and earthen jugs you find a small clear vial, a Potion of Resilience. It may be taken at any time. You may then roll two extra combat dice in defence when you next defend. The card is then discarded.', type: 'treasure', image: POTION_RESILIENCE_IMAGE },
    { name: 'Potion of Speed', description: 'Standing on a shelf you see a dusty bottle. As you wipe it clean, you realize it is a potion of speed. You may drink the potion at any time. It will allow you to roll twice as many dice as usual the next time you move. The card is then discarded.', type: 'treasure', image: POTION_SPEED_IMAGE },
    { name: 'Potion of Strength', description: 'You find a small purple bottle. It is a Potion of Strength. You may drink the potion at any time. It will enable you to roll two extra combat dice in attack in your next attack. The card is then discarded.', type: 'treasure', image: POTION_STRENGTH_IMAGE },
    { name: 'Trap!', description: 'As you search you unwittingly set off a trap. An arrow shoots out from the wall. You must lose one body point. Return this card to the treasure pile.', type: 'trap', image: TRAP_ARROW_IMAGE },
    { name: 'Trap!', description: 'You feel the gentle pressure of a trip wire against your leg, you spin round... but it is too late. You lose one body point from the crossbow bolt that shoots from the wall. Return this card to the treasure pile.', type: 'trap', image: TRAP_ARROW_IMAGE },
    { name: 'Trap!', description: 'The stone beneath your foot begins to give way and all too late you realize it is a trap. You fall into a pit and lose one Body point. You may climb out and move as normal on your next turn. The pit then closes. Return this card to the treasure pile.', type: 'trap', image: TRAP_PIT_IMAGE },
    { name: 'Treasure Horde!', description: 'Luck is with you. A small treasure chest you find, hidden under an old fur, contains 100 gold coins. Record the money on the back of your character sheet.', type: 'treasure', image: TREASURE_HORDE_IMAGE },
    { name: 'Wandering Monster', description: 'As you are busy searching, a monster stalks up on you and attacks. The Evil Wizard player may place the wandering monster shown in the Quest Book for this adventure in any square next to you. The monster attacks immediately. Return this card to the treasure pile.', type: 'monster', image: WANDERING_MONSTER_IMAGE },
    { name: 'Wandering Monster', description: 'As you are busy searching, a monster stalks up on you and attacks. The Evil Wizard player may place the wandering monster shown in the Quest Book for this adventure in any square next to you. The monster attacks immediately. Return this card to the treasure pile.', type: 'monster', image: WANDERING_MONSTER_IMAGE },
    { name: 'Wandering Monster', description: 'As you are busy searching, a monster stalks up on you and attacks. The Evil Wizard player may place the wandering monster shown in the Quest Book for this adventure in any square next to you. The monster attacks immediately. Return this card to the treasure pile.', type: 'monster', image: WANDERING_MONSTER_IMAGE },
    { name: 'Wandering Monster', description: 'As you are busy searching, a monster stalks up on you and attacks. The Evil Wizard player may place the wandering monster shown in the Quest Book for this adventure in any square next to you. The monster attacks immediately. Return this card to the treasure pile.', type: 'monster', image: WANDERING_MONSTER_IMAGE },
    { name: 'Wandering Monster', description: 'As you are busy searching, a monster stalks up on you and attacks. The Evil Wizard player may place the wandering monster shown in the Quest Book for this adventure in any square next to you. The monster attacks immediately. Return this card to the treasure pile.', type: 'monster', image: WANDERING_MONSTER_IMAGE },
];

const App = () => {
    const [deck, setDeck] = useState<Card[]>([]);
    const [drawnCard, setDrawnCard] = useState<Card | null>(null);
    const initialDeckSize = FULL_DECK.length;

    const shuffleDeck = useCallback(() => {
        const shuffled = [...FULL_DECK];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        setDeck(shuffled);
        setDrawnCard(null);
    }, []);

    useEffect(() => {
        shuffleDeck();
    }, [shuffleDeck]);

    const drawCard = () => {
        if (deck.length === 0) {
            setDrawnCard(null);
            return;
        };

        const newDeck = [...deck];
        const card = newDeck.shift()!; 

        setDrawnCard(card);

        if (card.type !== 'treasure') {
            // Return traps, monsters, and neutral cards to the deck
            newDeck.push(card); 
        }
        
        setDeck(newDeck);
    };
    
    const hasNoTreasureLeft = deck.filter(c => c.type === 'treasure').length === 0;

    return (
        <>
            <style>{`
                .container {
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                    align-items: center;
                    perspective: 1000px;
                }
                .title {
                    font-family: 'MedievalSharp', cursive;
                    font-size: 3rem;
                    color: #ffd700;
                    text-shadow: 2px 2px 4px #000;
                    margin: 0;
                }
                .card-container {
                    width: 300px;
                    height: 420px;
                    cursor: pointer;
                }
                .card {
                    width: 100%;
                    height: 100%;
                    border-radius: 15px;
                    box-shadow: 0 10px 20px rgba(0,0,0,0.4), inset 0 0 15px rgba(0,0,0,0.5);
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-end; /* Align text to bottom */
                    align-items: center;
                    box-sizing: border-box;
                    transition: transform 0.6s, box-shadow 0.3s;
                    transform-style: preserve-3d;
                    border-style: solid;
                    border-width: 8px;
                    background-size: cover;
                    background-position: center;
                    background-repeat: no-repeat;
                }
                .card.back {
                    border-color: #4a4a4a;
                    background-image: url(${CARD_BACK_IMAGE});
                }
                .card.back:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 25px rgba(0,0,0,0.5), inset 0 0 15px rgba(0,0,0,0.5);
                }
                .card.treasure { border-color: #ffd700; }
                .card.trap { border-color: #b22222; }
                .card.monster { border-color: #8b0000; }
                .card.neutral { border-color: #808080; }
                
                .card-text-content {
                    background-color: rgba(0, 0, 0, 0.75);
                    color: #f0e6d2;
                    width: 100%;
                    padding: 15px;
                    box-sizing: border-box;
                    border-radius: 0 0 7px 7px;
                    text-align: center;
                }

                .card-name {
                    font-family: 'MedievalSharp', cursive;
                    font-size: 1.6rem;
                    font-weight: bold;
                    margin: 0 0 10px 0;
                    color: #ffd700;
                }
                .card-description {
                    font-size: 1rem;
                    line-height: 1.4;
                }
                .controls {
                    display: flex;
                    gap: 20px;
                }
                button {
                    font-family: 'MedievalSharp', cursive;
                    font-size: 1.2rem;
                    padding: 12px 24px;
                    border: none;
                    border-radius: 8px;
                    color: #f0e6d2;
                    background: linear-gradient(145deg, #7a7369, #5a5245);
                    box-shadow: 0 5px 10px rgba(0,0,0,0.3);
                    cursor: pointer;
                    transition: all 0.2s ease-in-out;
                    border-bottom: 3px solid #3a3a3a;
                }
                button:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 8px 15px rgba(0,0,0,0.4);
                }
                button:active {
                    transform: translateY(1px);
                    box-shadow: 0 3px 7px rgba(0,0,0,0.3);
                }
                button:disabled {
                    background: #4a4a4a;
                    color: #888;
                    cursor: not-allowed;
                    box-shadow: none;
                    transform: none;
                    border-bottom: 3px solid #2a2a2a;
                }
                .counter, .deck-empty-message {
                    font-size: 1.2rem;
                    font-weight: bold;
                    background-color: rgba(0,0,0,0.3);
                    padding: 8px 16px;
                    border-radius: 8px;
                }
                 .deck-empty-message {
                    color: #ffd700;
                 }
            `}</style>
            <div className="container">
                <h1 className="title">Treasure Deck</h1>

                <div className="card-container" onClick={deck.length > 0 ? drawCard : undefined}>
                     <div 
                        className={`card ${drawnCard ? drawnCard.type : 'back'}`}
                        style={{ backgroundImage: drawnCard ? `url(${drawnCard.image})` : `url(${CARD_BACK_IMAGE})` }}
                        aria-live="polite"
                    >
                        {drawnCard && (
                            <div className="card-text-content">
                                <div className="card-name">{drawnCard.name}</div>
                                <div className="card-description">{drawnCard.description}</div>
                            </div>
                        )}
                         {!drawnCard && deck.length === 0 && (
                             <div className="card-text-content">
                                 <div className="card-name">Deck Empty</div>
                             </div>
                         )}
                    </div>
                </div>

                <div className="controls">
                    <button onClick={drawCard} disabled={deck.length === 0}>Draw Card</button>
                    <button onClick={shuffleDeck}>Shuffle Deck</button>
                </div>

                <div className="counter">
                    Cards in Deck: {deck.length} / {initialDeckSize}
                </div>

                {hasNoTreasureLeft && deck.length > 0 && <div className="deck-empty-message">All treasure found! Keep drawing or shuffle for a new adventure.</div>}
            </div>
        </>
    );
};

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}
