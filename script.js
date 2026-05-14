const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("telephone");
const id=document.getElementById("id");
const btnAjout = document.getElementById("btn-ajout");
const liste = document.getElementsByTagName("tbody")[0];
//let numero=0;
let tabcontact = [];
let pageActuelle = 1;
let parPage = 5;
const recherche = document.getElementById("recherche");
recherche.addEventListener("keyup", function(){
    pageActuelle = 1;
    lister();
});
//blur=a la sortie d'un champs
//onblur = sortie de champs
//onkeyup = sortie de touche du cavlier 
// e = level 
tel.addEventListener("blur", () => verifTel());
tel.addEventListener("keyup", () => verifTel());
nom.addEventListener("keyup",(e)=>{
    if((e.key>='a' && e.key<='z') || (e.key>='A' && e.key<='Z')){
        nom.style.borderColor="grey";
    }
    else{
        nom.style.borderColor="red";
    }
})

function verifTel(){
    //isnan est un booleen
    if(isNaN(tel.value) == false && tel.value.length ==9){
        tel.style.borderColor="grey";
    }
    else{
        tel.style.borderColor="red";
        
    }
}

btnAjout.onclick = function () {
    //VERIFIER QUE TOUS LES CHAMPS SONT REMPLIS
    if (prenom.value.trim() == "" || nom.value.trim() == "" || tel.value.trim() == "") {
        alert('tous les champs sont obligatoires');
    }
    // AJOUT DES ELEMENTS DANS LE TABLEAU
    else {
        //numero++;
        let c = {
            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            tel: tel.value.trim()
        };
        // si le champs id est vide ,on est en mode ajout
        if(id.value==""){
            tabcontact.push(c);
        }
        else{
            tabcontact[id.value]=c;
            id.value="";
            btnAjout.innerText="Ajouter";
        }
        // Appelle de la fonction lister pour raffraichir le tableau HTML
        lister();
        // VIDER LES CHAMPS
        prenom.value = "";
        nom.value = "";
        tel.value = "";
    }

}
function supprimer(indice) {
    if (confirm("Voulez vous supprimer ce contact")) {
        //splice permet de supprimer un ou des elements a partir de l'indice
        tabcontact.splice(indice, 1);
        lister();
    }

}
    function lister() {
    liste.innerHTML = "";

    let mot = recherche.value.toLowerCase();

    let resultat = tabcontact.filter(contact =>
        contact.prenom.toLowerCase().includes(mot) ||
        contact.nom.toLowerCase().includes(mot) ||
        contact.tel.includes(mot)
    );

    let debut = (pageActuelle - 1) * parPage;
    let fin = debut + parPage;

    let pageContacts = resultat.slice(debut, fin);

    pageContacts.forEach((element, index) => {
        liste.innerHTML += `
        <tr>
            <td>${debut + index + 1}</td>
            <td>${element.prenom}</td>
            <td>${element.nom}</td>
            <td>${element.tel}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="modifier(${debut + index})">✏️</button>
                <button class="btn btn-danger btn-sm" onclick="supprimer(${debut + index})">❌</button>
            </td>
        </tr>`;
    });

    afficherPagination(resultat.length);
}

function modifier(indice){
    //ici on fait le remplissage du formulaire apres un clic du boutton modifier sur une ligne (indice) du tableau
    prenom.value=tabcontact[indice].prenom;
    nom.value=tabcontact[indice].nom;
    tel.value=tabcontact[indice].tel;
   id.value=indice;
   btnAjout.innerText="Modifier";
}
function afficherPagination(total) {

    let pages = Math.ceil(total / parPage);
    let div = document.getElementById("pagination");

    div.innerHTML = "";

    // bouton précédent
    div.innerHTML += `
    <button class="btn btn-sm btn-dark m-1"
    onclick="precedent()">⬅ Précédent</button>
    `;
    for(let i = 1; i <= pages; i++){

        let couleur = (i == pageActuelle) ? "btn-primary" : "btn-outline-primary";

        div.innerHTML += `
        <button class="btn btn-sm ${couleur} m-1"
        onclick="changerPage(${i})">${i}</button>
        `;
    }
    div.innerHTML += `
    <button class="btn btn-sm btn-dark m-1"
    onclick="suivant(${pages})">Suivant ➡</button>
    `;
}
function changerPage(page){
    pageActuelle = page;
    lister();
}
function precedent(){
    if(pageActuelle > 1){
        pageActuelle--;
        lister();
    }
}

function suivant(totalPages){
    if(pageActuelle < totalPages){
        pageActuelle++;
        lister();
    }
}