// let computer = {
//     "marca": "Asus",
//     "monello": "Vivobook",
//     "prezzo": 500,
//     "file":["over_beer", "marketing", "plateform"],
//     "open": function(file_open){
//         console.log(`Sto aprendo file ${file_open}`)
//     },
//     "showFile": function(){
//         this.file.forEach((testo)=> console.log(testo))
//     },
//     addFile: function(nome){
//         this.file.push(nome);

//     }
// }

// computer.open("marketing");
// computer.addFile("Lezione");
// computer.showFile();

let bowling = {
    giocatori: [
        {Name: "Maurizio", Surname: "Catino", scores:[1,5,10,0,5,9,6,9,5,7]},
        {Name: "Nicolina", Surname: "Vesco", scores:[1,8,10,0,5,9,6,4,5,7]},
        {Name: "Angelo", Surname: "Cardone", scores:[1,5,1,0,5,9,2,9,5,7]},

    ],
// Ragionamento: devo sommare i scores su ogni giocatore quindi per fare la somma devo usare un .reduce per ogni giocatore .forEach
    setFinalScore:function() {
        this.giocatori.forEach((giocatore) => 
        
            giocatore.finalScore= giocatore.scores.reduce((acc,punteggio) => acc + punteggio, 0));
            
    },

// Ragionamento: per avere il vincitore devo indiduare il giocatore creando una variabile che salverà il giocatore partendo dal 1 giocatore al indice 0, poi per sapere il giocatore che ha il punteggio più alto devo utilizzare la condizione if/else e devo anche ciclare ogni giocatore quindi bisogna utilizzare anche .forEach. 
    
    setWinner: function(){
        let winner=this.giocatori[0]; 
        // Partendo da un giocatore in posizione 0 dobbiamo verificare il giocatore che ha il punteggio più alto, se questo è più alto del giocatore salvato in let winner allora prendi il giocatore e sostituiscilo al giocatore salvato in winner.
        this.giocatori.forEach((giocatore) => {
           
        if (giocatore.finalScore> winner.FinalScore){
            winner=giocatore;
        }
        })
    console.log(`Il vincitore è ${winner.Name} con punteggio finale ${winner.finalScore}`);
    
    },
// Ragionamento: i tiri devono essere 10 quindi si usa la condizione for e per avere sempre i numeri casuali del tiro bisogna utilizzare il Math.random, ma per avere il numero dentro l'array scores devo utilizzare il push e che tutte queste azioni succedono per ogni singolo giocatore devo ciclarli con .forEach. Passaggi: 1. for 2.push 3.forEach 4.Math.random
    setScores:function(){
        this.giocatori.forEach((giocatore)=>{
            for(let i=1; i<=10; i++){
                giocatore.scores.push(Math.floor(Math.random()*(10-0+0)+0));
            }

        })
    },
// Ragionamento: Se voglio aggiungere un nuovo giocatore nell'array sicuramente devo usare un .push e devo creare una funzione inserendo due parametri con nome e cognome
    addPlayer:function(nome,cognome){
        this.giocatori.push({Name:nome,Surname:cognome, scores:[]})
    }

}

bowling.addPlayer("Sara","Spadafina")
bowling.setScores()
bowling.setFinalScore()
bowling.setWinner()

console.log(bowling);

