
import * as SQLite from 'expo-sqlite';

// =========================
// INTERFACES
// =========================

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha: string;
}

export interface Jornada {
  id: number;
  titulo: string;
  descricao: string;
  data: string;
  usuario_id: number;
}

export interface Musica {
  id: number;
  titulo: string;
  artista: string;
  categoria: string;
  link: string;
  usuario_id: number;
}

export interface Santo {
  id: number;
  nome: string;
  titulo: string;
  descricao: string;
  virtude: string;
  frase: string;
  usuario_id: number;
}

const DB_NAME = 'juventude.db';

let db: SQLite.SQLiteDatabase;

// =========================
// CONFIGURAÇÃO DO BANCO
// =========================

export async function setupDatabase() {
  if (db) {
    return db;
  }

  db = await SQLite.openDatabaseAsync(DB_NAME);

  await db.execAsync('PRAGMA foreign_keys = ON;');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      senha TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS jornadas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      descricao TEXT NOT NULL,
      data TEXT NOT NULL,
      usuario_id INTEGER NOT NULL,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
        ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS musicas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      artista TEXT NOT NULL,
      categoria TEXT NOT NULL,
      link TEXT NOT NULL,
      usuario_id INTEGER NOT NULL,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
        ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS santos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      titulo TEXT NOT NULL,
      descricao TEXT NOT NULL,
      virtude TEXT NOT NULL,
      frase TEXT NOT NULL,
      usuario_id INTEGER NOT NULL,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
        ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS santos_iniciais (
      usuario_id INTEGER PRIMARY KEY,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
        ON DELETE CASCADE
    );
  `);

  // Verifica se a tabela antiga de músicas possui usuario_id
  const colunas = await db.getAllAsync<{ name: string }>(
    'PRAGMA table_info(musicas)'
  );

  const possuiUsuarioId = colunas.some(
    coluna => coluna.name === 'usuario_id'
  );

  if (!possuiUsuarioId) {
    await db.execAsync(`
      ALTER TABLE musicas
      ADD COLUMN usuario_id INTEGER REFERENCES usuarios(id)
      ON DELETE CASCADE;
    `);
  }

  return db;
}

// =========================
// DADOS INICIAIS DOS SANTOS
// =========================

const santosIniciais = [
  {
    nome: 'São Carlo Acutis',
    titulo: 'O jovem da Eucaristia',
    descricao:
      'Carlo nasceu em 1991 e ficou conhecido por sua devoção à Eucaristia e por utilizar seus conhecimentos de informática para evangelizar.',
    virtude: 'Eucaristia',
    frase: 'A Eucaristia é minha estrada para o céu.'
  },
  {
    nome: 'Santa Teresinha',
    titulo: 'A pequena via do amor',
    descricao:
      'Teresinha de Lisieux ensinou que a santidade também está nas pequenas atitudes realizadas com amor.',
    virtude: 'Simplicidade',
    frase: 'Fazer pequenas coisas com grande amor.'
  },
  {
    nome: 'São Domingos Sávio',
    titulo: 'A alegria de ser santo',
    descricao:
      'Jovem discípulo de Dom Bosco, procurou viver a amizade com Deus com alegria e dedicação.',
    virtude: 'Alegria',
    frase: 'Quero ser santo e feliz.'
  },
  {
    nome: 'Santa Maria Goretti',
    titulo: 'Um coração de fé',
    descricao:
      'Conhecida por sua fé e por seu testemunho de perdão, é lembrada como exemplo de confiança em Deus.',
    virtude: 'Perdão',
    frase: 'Um testemunho de fé e perdão.'
  }
];

// =========================
// SERVIÇOS DO BANCO
// =========================

export const dbService = {

  // USUÁRIOS

  async createUser(nome: string, email: string, senha: string) {
    const database = await setupDatabase();

    return await database.runAsync(
      'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
      [nome, email, senha]
    );
  },

  async login(email: string, senha: string): Promise<Usuario | null> {
    const database = await setupDatabase();

    const usuario = await database.getFirstAsync<Usuario>(
      'SELECT * FROM usuarios WHERE email = ? AND senha = ?',
      [email, senha]
    );

    return usuario ?? null;
  },

  async getUsers(): Promise<Usuario[]> {
    const database = await setupDatabase();

    return await database.getAllAsync<Usuario>(
      'SELECT * FROM usuarios ORDER BY nome'
    );
  },

  // MINHA JORNADA

  async create(
    titulo: string,
    descricao: string,
    usuario_id: number
  ) {
    const database = await setupDatabase();
    const data = new Date().toLocaleDateString('pt-BR');

    return await database.runAsync(
      `INSERT INTO jornadas
       (titulo, descricao, data, usuario_id)
       VALUES (?, ?, ?, ?)`,
      [titulo, descricao, data, usuario_id]
    );
  },

  async getAll(usuario_id: number): Promise<Jornada[]> {
    const database = await setupDatabase();

    return await database.getAllAsync<Jornada>(
      `SELECT * FROM jornadas
       WHERE usuario_id = ?
       ORDER BY id DESC`,
      [usuario_id]
    );
  },

  async update(
    id: number,
    titulo: string,
    descricao: string,
    usuario_id: number
  ) {
    const database = await setupDatabase();

    return await database.runAsync(
      `UPDATE jornadas
       SET titulo = ?, descricao = ?
       WHERE id = ? AND usuario_id = ?`,
      [titulo, descricao, id, usuario_id]
    );
  },

  async delete(id: number, usuario_id: number) {
    const database = await setupDatabase();

    return await database.runAsync(
      `DELETE FROM jornadas
       WHERE id = ? AND usuario_id = ?`,
      [id, usuario_id]
    );
  },

  // MÚSICAS

  async createMusica(
    titulo: string,
    artista: string,
    categoria: string,
    link: string,
    usuario_id: number
  ) {
    const database = await setupDatabase();

    return await database.runAsync(
      `INSERT INTO musicas
       (titulo, artista, categoria, link, usuario_id)
       VALUES (?, ?, ?, ?, ?)`,
      [titulo, artista, categoria, link, usuario_id]
    );
  },

  async getMusicas(usuario_id: number): Promise<Musica[]> {
    const database = await setupDatabase();

    return await database.getAllAsync<Musica>(
      `SELECT * FROM musicas
       WHERE usuario_id = ?
       ORDER BY titulo`,
      [usuario_id]
    );
  },

  async updateMusica(
    id: number,
    titulo: string,
    artista: string,
    categoria: string,
    link: string,
    usuario_id: number
  ) {
    const database = await setupDatabase();

    return await database.runAsync(
      `UPDATE musicas
       SET titulo = ?, artista = ?, categoria = ?, link = ?
       WHERE id = ? AND usuario_id = ?`,
      [titulo, artista, categoria, link, id, usuario_id]
    );
  },

  async deleteMusica(id: number, usuario_id: number) {
    const database = await setupDatabase();

    return await database.runAsync(
      `DELETE FROM musicas
       WHERE id = ? AND usuario_id = ?`,
      [id, usuario_id]
    );
  },

  // SANTOS

  async getSantos(usuario_id: number): Promise<Santo[]> {
    const database = await setupDatabase();

    // Verifica se os santos iniciais já foram inseridos
    const iniciais = await database.getFirstAsync<{ usuario_id: number }>(
      'SELECT usuario_id FROM santos_iniciais WHERE usuario_id = ?',
      [usuario_id]
    );

    // Insere os quatro santos apenas na primeira abertura
    if (!iniciais) {
      for (const santo of santosIniciais) {
        await database.runAsync(
          `INSERT INTO santos
           (nome, titulo, descricao, virtude, frase, usuario_id)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [
            santo.nome,
            santo.titulo,
            santo.descricao,
            santo.virtude,
            santo.frase,
            usuario_id
          ]
        );
      }

      await database.runAsync(
        'INSERT INTO santos_iniciais (usuario_id) VALUES (?)',
        [usuario_id]
      );
    }

    return await database.getAllAsync<Santo>(
      `SELECT * FROM santos
       WHERE usuario_id = ?
       ORDER BY nome`,
      [usuario_id]
    );
  },

  async createSanto(
    nome: string,
    titulo: string,
    descricao: string,
    virtude: string,
    frase: string,
    usuario_id: number
  ) {
    const database = await setupDatabase();

    return await database.runAsync(
      `INSERT INTO santos
       (nome, titulo, descricao, virtude, frase, usuario_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nome, titulo, descricao, virtude, frase, usuario_id]
    );
  },

  async updateSanto(
    id: number,
    nome: string,
    titulo: string,
    descricao: string,
    virtude: string,
    frase: string,
    usuario_id: number
  ) {
    const database = await setupDatabase();

    return await database.runAsync(
      `UPDATE santos
       SET nome = ?, titulo = ?, descricao = ?,
           virtude = ?, frase = ?
       WHERE id = ? AND usuario_id = ?`,
      [nome, titulo, descricao, virtude, frase, id, usuario_id]
    );
  },

  async deleteSanto(id: number, usuario_id: number) {
    const database = await setupDatabase();

    return await database.runAsync(
      `DELETE FROM santos
       WHERE id = ? AND usuario_id = ?`,
      [id, usuario_id]
    );
  }
};
