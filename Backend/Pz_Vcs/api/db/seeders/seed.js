const bcrypt = require("bcrypt");

async function seed(db) {

console.log("Seeding started...");


// ======================
// ADMIN
// ======================

const adminExists = await db.Admin.findOne({
where: { email: "admin@gmail.com" }
});

if (!adminExists) {

await db.Admin.create({
felhasznalonev: "admin",
email: "admin@gmail.com",
jelszo: bcrypt.hashSync("admin123",10)
});

console.log("Admin created.");

}


// ======================
// USER
// ======================

let user = await db.Felhasznalo.findOne({
where: { email: "user@gmail.com" }
});

if (!user){

user = await db.Felhasznalo.create({

email:"user@gmail.com",
felhasznalonev:"user1",
jelszo: bcrypt.hashSync("user123",10),
telepules:"Budapest",
iranyitoszam:1111

});

console.log("User created.");

}


// ======================
// CIPŐK
// ======================

let cipo = await db.Cipo.findOne({
where:{ nev:"Nike Air Zoom" }
});

if(!cipo){

const createdShoes = await db.Cipo.bulkCreate([

{
ar:30000,
nev:"Nike Air Zoom",
marka:"Nike",
tipus:"utcai cipő"
},

{
ar:45000,
nev:"Adidas Predator",
marka:"Adidas",
tipus:"focicipő"
}

]);

console.log("Shoes created");


// ======================
// MÉRETEK
// ======================

for(const shoe of createdShoes){

const meretek = [];

for(let meret=38; meret<=46; meret++){

meretek.push({

cipo_id: shoe.id,
meret: meret

});

}

await db.CipoMeret.bulkCreate(meretek);

}

console.log("Sizes created");


// ======================
// KÉPEK
// ======================

await db.CipoKep.bulkCreate([

{
cipo_id: createdShoes[0].id,
url:"nike.jpg"
},

{
cipo_id: createdShoes[1].id,
url:"adidas.jpg"
}

]);

console.log("Images created");

cipo = createdShoes[0];

}


// ======================
// RENDELÉS
// ======================

const rendelesExists = await db.Rendeles.findOne({

where:{

Cipo_id: cipo.id,
Felhasznalo_id: user.id,
meret:42

}

});


if(!rendelesExists){

await db.Rendeles.create({

allapot:"szállítás alatt",
fizetes:"kártyával",
meret:42,
mennyiseg:2,
Cipo_id:cipo.id,
Felhasznalo_id:user.id

});

console.log("Order created");

}


console.log("Seeding finished");

}

module.exports = seed;