
import { getDb } from "./_shared/db.js";
export async function handler(){
  try{
    const db = await getDb();
    await db.collection("museum").deleteMany({});
    await db.collection("painter").deleteMany({});
    await db.collection("painting").deleteMany({});

    const museums = await db.collection("museum").insertMany([
      { name: "Museo del Prado", year: 1819, location: "Madrid, España", createdAt: new Date() },
      { name: "Louvre", year: 1793, location: "París, Francia", createdAt: new Date() },
      { name: "Uffizi", year: 1581, location: "Florencia, Italia", createdAt: new Date() },
      { name: "Metropolitan Museum of Art", year: 1870, location: "Nueva York, EE.UU.", createdAt: new Date() },
      { name: "Museo Reina Sofía", year: 1992, location: "Madrid, España", createdAt: new Date() },
      { name: "National Gallery", year: 1824, location: "Londres, Reino Unido", createdAt: new Date() }
    ]);
    const mIds = Object.values(museums.insertedIds).map(id=>String(id));

    const painters = await db.collection("painter").insertMany([
      { name: "Pablo Picasso", birthYear: 1881, nationality: "España", createdAt: new Date() },
      { name: "Leonardo da Vinci", birthYear: 1452, nationality: "Italia", createdAt: new Date() },
      { name: "Claude Monet", birthYear: 1840, nationality: "Francia", createdAt: new Date() },
      { name: "Diego Velázquez", birthYear: 1599, nationality: "España", createdAt: new Date() },
      { name: "Salvador Dalí", birthYear: 1904, nationality: "España", createdAt: new Date() },
      { name: "Frida Kahlo", birthYear: 1907, nationality: "México", createdAt: new Date() }
    ]);
    const pIds = Object.values(painters.insertedIds).map(id=>String(id));

    await db.collection("painting").insertMany([
      { title:"Las Meninas", technique:"Óleo sobre lienzo", year:1656, description:"Obra maestra barroca.", museumId:mIds[0], painterId:pIds[3], createdAt:new Date() },
      { title:"La Gioconda", technique:"Óleo", year:1503, description:"Conocida como Mona Lisa.", museumId:mIds[1], painterId:pIds[1], createdAt:new Date() },
      { title:"Impresión, sol naciente", technique:"Óleo", year:1872, description:"Obra clave del Impresionismo.", museumId:mIds[5], painterId:pIds[2], createdAt:new Date() },
      { title:"El jardín de la Casa Azul", technique:"Óleo", year:1941, description:"Paisaje íntimo de Frida Kahlo.", museumId:mIds[3], painterId:pIds[5], createdAt:new Date() },
      { title:"Guernica", technique:"Óleo", year:1937, description:"Icono antibélico del siglo XX.", museumId:mIds[4], painterId:pIds[0], createdAt:new Date() },
      { title:"La persistencia de la memoria", technique:"Óleo", year:1931, description:"Relojes derretidos surrealistas.", museumId:mIds[3], painterId:pIds[4], createdAt:new Date() }
    ]);

    return { statusCode:200, body:"Seeded museums, painters, paintings" };
  }catch(e){
    return { statusCode:500, body:e.message };
  }
}
