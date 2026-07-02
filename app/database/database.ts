import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("crystalclear.db");

export function iniciarBanco() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS clientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      telefone TEXT,
      endereco TEXT,
      tipoPiscina TEXT,
      volume TEXT
    );
  `);

  console.log("✅ Banco de dados criado com sucesso!");
}

export default db; 

export async function salvarCliente(
  nome: string,
  telefone: string,
  endereco: string,
  tipo: string,
  volume: string
) {
  const db = await SQLite.openDatabaseAsync("crystalclear.db");

  await db.runAsync(
    `INSERT INTO clientes
    (nome, telefone, endereco, tipoPiscina, volume)
    VALUES (?, ?, ?, ?, ?)`,
    [nome, telefone, endereco, tipo, volume]
  );
}