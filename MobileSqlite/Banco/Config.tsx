import * as SQLite from 'expo-sqlite';

// criar uma conexão com o banco de dados
async function openDatabase() {
  try {
    const db = await SQLite.openDatabaseAsync("dataSSJ1");
    console.log("Banco de dados aberto com sucesso!");
    return db;
  } catch (error) {
    console.error("Erro ao abrir o banco de dados:", error);
  }
}

// criar uma tabela
async function createTable(db: SQLite.SQLiteDatabase) {
  try {
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS USUARIO (
        ID_US INTEGER PRIMARY KEY AUTOINCREMENT,
        NOME_US VARCHAR(100),
        EMAIL_US VARCHAR(100)
      );
    `);
    console.log("Tabela criada com sucesso!");
  } catch (error) {
    console.error("Erro ao criar a tabela:", error);
  }
}

// inserir
async function InserirDados(nome: string, email: string, db: SQLite.SQLiteDatabase) {
  try {
    const resultado = await db.runAsync(
      'INSERT INTO USUARIO (NOME_US, EMAIL_US) VALUES (?,?)',
      nome,
      email
    );
    console.log("Inserido! ID:", resultado.lastInsertRowId);
    return resultado;
  } catch (error) {
    console.log("Erro ao inserir:", error);
    return null;
  }
}

// exibir
async function exibirUsuarios(db: SQLite.SQLiteDatabase) {
  try {
    const resultado = await db.getAllAsync('SELECT * FROM USUARIO');
    return resultado;
  } catch (error) {
    console.log('Erro ao exibir:', error);
    return [];
  }
}

// **ATUALIZAR — CORRIGIDO**
async function AtualizarDados(id: number, nome: string, email: string, db: SQLite.SQLiteDatabase) {
  try {
    const resultado = await db.runAsync(
      'UPDATE USUARIO SET NOME_US = ?, EMAIL_US = ? WHERE ID_US = ?',
      nome,
      email,
      id
    );
    console.log("Atualizado com sucesso! ID:", id);
    return resultado;
  } catch (error) {
    console.error("Erro ao atualizar:", error);
    return null;
  }
}

// deletar
async function DeletarDados(id: number, db: SQLite.SQLiteDatabase) {
  try {
    const resultado = await db.runAsync(
      'DELETE FROM USUARIO WHERE ID_US = ?',
      id
    );
    console.log("Deletado com sucesso! ID:", id);
    return resultado;
  } catch (error) {
    console.error('Erro ao deletar:', error);
    return null;
  }
}

export { openDatabase, createTable, InserirDados, exibirUsuarios, DeletarDados, AtualizarDados };
