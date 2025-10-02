const prompt = require("prompt-sync")();
// const livre={
//     id_livre:1,
//     titre:"harry potter",
//     auteur:"J.K Rowling",
//     annee_de_publication:1997,
//     disponible:"oui",
// }
let liv=[];
let compt=1;

function livre(id,titre,auteur,annee_de_publication,disponible){
this.id=id;
this.tittre=titre;
this.auteur=auteur;
this.annee_de_publication=annee_de_publication;
this.disponible=disponible;
}

//
function ajouterLivres(listLivre)
{
   let id=prompt("entrer un id");
   let titre= prompt("entrer un tittre");
   let auteur= prompt("entrer un auteur");
  let annee_de_publication= prompt("entrer une annee")
   let diponible=prompt("oui/non");
liv.push(new livre(id,titre,auteur,annee_de_publication,diponible));
}
ajouterLivres(liv);
console.log(liv)

// AFFICHER LES TACHES

function AfficherLivres(listLivre){
for(let i =0; i<listLivre.length;i++){
    console.log("livre id:",listLivre[i].id,"titre:",listLivre[i].titre,"auteur:", listLivre[i].auteur,"datce_de_publication:",listLivre[i].date_de_publication,"disponible:",listLivre[i].disponible)
}
}
AfficherLivres(liv);
console.log(liv)


function TrierLivreParTitre(LIVER){
    return liv.sort((a,b=>a.titre.localeCompare(b.titre)));   
}
TrierLivreParTitre(liv);
console.log(liv)

function TrierLivreParAnnee (publication){
    return liv.sort ((a,b)=>a.annee-b.annee)
}
TrierLivreParAnnee (liv);
console;log(liv)

function AfficherUniquement(disponible){
    
    for (let i=0;i<liv.length;i++){

    }
}





