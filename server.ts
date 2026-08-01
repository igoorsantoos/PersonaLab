import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

import { mockDb } from './src/db/mockDb';
import { calculateIMC, calculateTMB, calculateTDEE } from './src/utils/calculations';
import { generatePersonalizedAdvice } from './src/services/gemini';
import { User, Profile, Product } from './src/types';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Helper middleware to extract mock user from token
  const authenticateUser = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Token de autenticação não fornecido' });
      return;
    }
    
    const token = authHeader.split(' ')[1];
    // Simple mock token format: mock-token-<userId> or email address
    if (token.startsWith('mock-token-')) {
      const userId = token.replace('mock-token-', '');
      const user = mockDb.findUserById(userId);
      if (user) {
        (req as any).user = user;
        next();
        return;
      }
    } else {
      // Allow raw email for quick mock authorization if needed
      const user = mockDb.findUserByEmail(token);
      if (user) {
        (req as any).user = user;
        next();
        return;
      }
    }
    
    res.status(401).json({ error: 'Sessão inválida ou expirada' });
  };

  // ==========================================
  // AUTHENTICATION API
  // ==========================================

  app.post('/api/auth/register', (req, res) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
      res.status(400).json({ error: 'Email e senha são obrigatórios' });
      return;
    }

    const existingUser = mockDb.findUserByEmail(email);
    if (existingUser) {
      res.status(400).json({ error: 'Este e-mail já está cadastrado' });
      return;
    }

    const newUser: User = {
      id: `u_${Date.now()}`,
      email: email.trim(),
      createdAt: new Date().toISOString()
    };

    mockDb.saveUser(newUser);

    // Generate token
    const token = `mock-token-${newUser.id}`;
    res.status(201).json({
      message: 'Cadastro realizado com sucesso!',
      user: newUser,
      token
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email e senha são obrigatórios' });
      return;
    }

    let user = mockDb.findUserByEmail(email);
    if (!user) {
      // Auto-register the user if they don't exist yet
      user = {
        id: `u_${Date.now()}`,
        email: email.trim(),
        createdAt: new Date().toISOString()
      };
      mockDb.saveUser(user);
    }

    // Since this is a highly optimized prototype, we accept any password or mock verification
    const token = `mock-token-${user.id}`;
    res.json({
      message: 'Login realizado com sucesso!',
      user,
      token
    });
  });

  app.post('/api/auth/recover-password', (req, res) => {
    const { email } = req.body;
    if (!email) {
      res.status(400).json({ error: 'E-mail é obrigatório' });
      return;
    }

    res.json({
      message: 'Se o e-mail estiver cadastrado, as instruções de recuperação foram enviadas.'
    });
  });

  // ==========================================
  // USER PROFILE API
  // ==========================================

  app.get('/api/profile', authenticateUser, (req, res) => {
    const user = (req as any).user as User;
    const profile = mockDb.getProfile(user.id);
    
    if (!profile) {
      res.json({ profile: null });
      return;
    }
    res.json({ profile });
  });

  app.post('/api/profile', authenticateUser, (req, res) => {
    const user = (req as any).user as User;
    const { sexo, idade, altura, peso, atividade, gordura, objetivo, dieta } = req.body;

    if (!sexo || !idade || !altura || !peso || !atividade || !objetivo || !dieta) {
      res.status(400).json({ error: 'Preencha todos os campos obrigatórios' });
      return;
    }

    // Convert values to correct numeric types
    const numericPeso = Number(peso);
    const numericAltura = Number(altura);
    const numericIdade = Number(idade);
    const numericGordura = gordura ? Number(gordura) : undefined;

    // Calculate health metrics
    const imc = calculateIMC(numericPeso, numericAltura);
    const tmb = calculateTMB(numericPeso, numericAltura, numericIdade, sexo);
    const tdee = calculateTDEE(tmb, atividade);

    const savedProfile = mockDb.saveProfile({
      userId: user.id,
      sexo,
      idade: numericIdade,
      altura: numericAltura,
      peso: numericPeso,
      atividade,
      gordura: numericGordura,
      objetivo,
      dieta,
      imc,
      tmb,
      tdee,
      updatedAt: new Date().toISOString()
    });

    res.json({
      message: 'Perfil atualizado com sucesso!',
      profile: savedProfile
    });
  });

  // ==========================================
  // PRODUCTS & RECOMMENDATIONS API
  // ==========================================

  app.get('/api/products', (req, res) => {
    const { objetivo, categoria } = req.query;
    let products = mockDb.getProducts();

    if (objetivo) {
      products = products.filter(p => p.objetivo === objetivo);
    }
    if (categoria) {
      products = products.filter(p => p.categoria.toLowerCase() === (categoria as string).toLowerCase());
    }

    res.json({ products });
  });

  app.post('/api/recommend', authenticateUser, async (req, res) => {
    const user = (req as any).user as User;
    const profile = mockDb.getProfile(user.id);

    if (!profile) {
      res.status(400).json({ error: 'Por favor, preencha seu perfil físico primeiro para receber recomendações personalizadas.' });
      return;
    }

    const products = mockDb.getProducts();
    try {
      const advice = await generatePersonalizedAdvice(profile as Profile, products);
      
      // Select the best products that match user's goal
      const recommendedProducts = products
        .filter(p => p.objetivo === profile.objetivo || p.objetivo === 'saude')
        .map(p => p.id);

      res.json({
        aiExplanation: advice,
        recommendedProducts
      });
    } catch (error: any) {
      res.status(500).json({ error: 'Erro ao gerar recomendações inteligentes.' });
    }
  });

  // ==========================================
  // VITE SERVICE INJECTION
  // ==========================================

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
