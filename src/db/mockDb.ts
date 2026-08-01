import fs from 'fs';
import path from 'path';
import { User, Profile, Product } from '../types';
import { INITIAL_PRODUCTS } from '../data/products';

const DB_DIR = path.join(process.cwd(), 'database');
const DB_FILE = path.join(DB_DIR, 'db.json');

interface Schema {
  usuarios: any[];
  perfil: any[];
  produtos: any[];
}

function initDb() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  
  if (!fs.existsSync(DB_FILE)) {
    const defaultData: Schema = {
      usuarios: [],
      perfil: [],
      produtos: INITIAL_PRODUCTS
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
  }
}

function readDb(): Schema {
  initDb();
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return { usuarios: [], perfil: [], produtos: INITIAL_PRODUCTS };
  }
}

function writeDb(data: Schema) {
  initDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export const mockDb = {
  getUsers: () => readDb().usuarios,
  saveUser: (user: any) => {
    const db = readDb();
    db.usuarios.push(user);
    writeDb(db);
    return user;
  },
  findUserByEmail: (email: string) => {
    return readDb().usuarios.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  },
  findUserById: (id: string) => {
    return readDb().usuarios.find((u: any) => u.id === id);
  },
  
  getProfile: (userId: string) => {
    return readDb().perfil.find((p: any) => p.usuario_id === userId || p.userId === userId);
  },
  saveProfile: (profile: any) => {
    const db = readDb();
    const index = db.perfil.findIndex((p: any) => p.usuario_id === profile.userId || p.userId === profile.userId);
    const formattedProfile = {
      id: profile.id || `p_${Date.now()}`,
      usuario_id: profile.userId, // keep BOTH for standard compatibility with MySQL layout requested
      userId: profile.userId,
      sexo: profile.sexo,
      idade: Number(profile.idade),
      altura: Number(profile.altura),
      peso: Number(profile.peso),
      atividade: profile.atividade,
      gordura: profile.gordura !== undefined ? Number(profile.gordura) : null,
      objetivo: profile.objetivo,
      dieta: profile.dieta,
      imc: Number(profile.imc),
      tmb: Number(profile.tmb),
      tdee: Number(profile.tdee),
      created_at: profile.updatedAt || new Date().toISOString()
    };

    if (index >= 0) {
      db.perfil[index] = formattedProfile;
    } else {
      db.perfil.push(formattedProfile);
    }
    writeDb(db);
    return formattedProfile;
  },
  
  getProducts: () => {
    const db = readDb();
    // Garante que o catálogo de produtos sempre esteja sincronizado com a versão atual de INITIAL_PRODUCTS
    if (!db.produtos || db.produtos.length === 0 || JSON.stringify(db.produtos.map(p => p.id)) !== JSON.stringify(INITIAL_PRODUCTS.map(p => p.id))) {
      db.produtos = INITIAL_PRODUCTS;
      writeDb(db);
    }
    return db.produtos;
  }
};
