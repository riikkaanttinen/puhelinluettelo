const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

//puhelinluettelo taulukko

let puhelinluettelo = [];

//funktio esim haetaaan numero nimen perusteella

function haePuhelinnumero(lista, nimi) {
  for (let henkilo of lista) {
    if (henkilo.nimi.toLowerCase() === nimi.toLowerCase()) {
      return henkilo.puhelin;
    }
  }
  return "Numeroa ei löytynyt";
}

//lisätään henkilö

function lisaaHenkilo() {
  rl.question("Anna nimi: ", (nimi) => {
    rl.question("Anna puhelinnumero: ", (puhelin) => {
      let uusiHenkilo = {
        nimi: nimi,
        puhelin: puhelin,
      };

      puhelinluettelo.push(uusiHenkilo);
      console.log("Henkiö lisätty!\n");

      valikko();
    });
  });
}

//haetaan numero

function haeNumero() {
  rl.question("Anna nimi: ", (nimi) => {
    let numero = haePuhelinnumero(puhelinluettelo, nimi);
    console.log("Puhelinnumero: ", numero, "\n");
    valikko();
  });
}

//valikko

function valikko() {
  console.log("===PUHELINLUETTELO===");
  console.log("1 = Lisää henkilö");
  console.log("2 = Hae numero");
  console.log("3 = Lopeta");

  rl.question("Valinta: ", (valinta) => {
    if (valinta === "1") {
      lisaaHenkilo();
    } else if (valinta === "2") {
      haeNumero();
    } else if (valinta === "3") {
      console.log("Ohjelma suljettu");
      rl.close();
    } else {
      console.log("Virheellinen valinta!");
      valikko();
    }
  });
}
//käynnistys

valikko();
